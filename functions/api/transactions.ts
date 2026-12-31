import { neon } from '@neondatabase/serverless';
import type { Env } from '../_middleware';
import { deleteCloudinaryImage, isFiniteInt, isValidReceiptKey } from '../_cloudinary';

const ALLOWED_TYPES = new Set(['expense', 'income', 'topup', 'saving']);
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^\d{2}:\d{2}$/;

export const onRequestPost: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const sql = neon(env.DATABASE_URL);
  const userId = data.userId;
  let b: any;
  try { b = await request.json(); } catch { return Response.json({ error: 'JSON tidak valid.' }, { status: 400 }); }

  const type = String(b?.type || '');
  const rawAmt = Number(b?.amount);
  const amount = Math.round(rawAmt);
  const walletId = typeof b?.walletId === 'string' ? b.walletId.trim() : '';
  const fromId = typeof b?.fromId === 'string' && b.fromId.trim() ? b.fromId.trim() : null;
  const goalId = typeof b?.goalId === 'string' && b.goalId.trim() ? b.goalId.trim() : null;
  const date = typeof b?.date === 'string' ? b.date.trim() : '';
  const time = typeof b?.time === 'string' && TIME_RE.test(b.time.trim()) ? b.time.trim() : '00:00';
  const rawVoucher = b?.voucherSaved === undefined || b?.voucherSaved === null ? 0 : Number(b.voucherSaved);
  const voucherSaved = isFiniteInt(rawVoucher) ? Math.max(0, Math.round(rawVoucher)) : 0;
  const receiptKey = b?.receiptKey ?? null;

  if (!ALLOWED_TYPES.has(type) || !isFiniteInt(rawAmt) || amount <= 0 || !walletId || walletId.length > 40 || !DATE_RE.test(date)) {
    return Response.json({ error: 'Data transaksi tidak valid atau tidak lengkap.' }, { status: 400 });
  }
  if (receiptKey !== null && !isValidReceiptKey(userId, receiptKey)) {
    return Response.json({ error: 'receiptKey tidak valid.' }, { status: 400 });
  }

  // Verify target wallet (and optional source wallet / savings goal) belong to this user
  const wRows = await sql`SELECT id FROM wallets WHERE user_id = ${userId} AND id = ${walletId}`;
  if (!wRows.length) return Response.json({ error: 'Dompet tidak ditemukan.' }, { status: 400 });
  if (fromId && fromId !== walletId) {
    const fRows = await sql`SELECT id FROM wallets WHERE user_id = ${userId} AND id = ${fromId}`;
    if (!fRows.length) return Response.json({ error: 'Dompet sumber tidak ditemukan.' }, { status: 400 });
  }
  if (type === 'saving' && goalId) {
    const gRows = await sql`SELECT id FROM savings_goals WHERE user_id = ${userId} AND id = ${goalId}`;
    if (!gRows.length) return Response.json({ error: 'Target tabungan tidak ditemukan.' }, { status: 400 });
  }

  const desc = String(b?.desc || 'Transaksi').trim().slice(0, 80) || 'Transaksi';
  const categoryId = String(b?.categoryId || 'food').trim().slice(0, 40) || 'food';
  const source = String(b?.source || 'Manual').trim().slice(0, 40) || 'Manual';

  const queries: any[] = [
    sql`
      INSERT INTO transactions (
        user_id, type, description, amount, wallet_id, from_wallet_id,
        category_id, goal_id, tx_date, tx_time, source, voucher_saved, receipt_key
      ) VALUES (
        ${userId}, ${type}, ${desc}, ${amount},
        ${walletId}, ${fromId}, ${categoryId},
        ${goalId}, ${date}, ${time},
        ${source}, ${voucherSaved}, ${receiptKey}
      )
      RETURNING id::int8 AS id
    `,
  ];

  if (type === 'topup') {
    queries.push(sql`UPDATE wallets SET balance = balance + ${amount} WHERE user_id = ${userId} AND id = ${walletId}`);
    if (fromId && fromId !== walletId) {
      queries.push(sql`UPDATE wallets SET balance = balance - ${amount} WHERE user_id = ${userId} AND id = ${fromId}`);
    }
  } else if (type === 'income') {
    queries.push(sql`UPDATE wallets SET balance = balance + ${amount} WHERE user_id = ${userId} AND id = ${walletId}`);
  } else {
    queries.push(sql`UPDATE wallets SET balance = balance - ${amount} WHERE user_id = ${userId} AND id = ${walletId}`);
  }

  if (type === 'saving' && goalId) {
    queries.push(sql`UPDATE savings_goals SET saved = saved + ${amount} WHERE user_id = ${userId} AND id = ${goalId}`);
  }

  queries.push(sql`
    UPDATE profiles SET
      streak_days = CASE
        WHEN last_log_date = ${date}::date THEN streak_days
        WHEN last_log_date = (${date}::date - INTERVAL '1 day')::date THEN streak_days + 1
        ELSE 1
      END,
      streak_best = GREATEST(streak_best, CASE
        WHEN last_log_date = ${date}::date THEN streak_days
        WHEN last_log_date = (${date}::date - INTERVAL '1 day')::date THEN streak_days + 1
        ELSE 1
      END),
      total_active_days = CASE WHEN last_log_date = ${date}::date THEN total_active_days ELSE total_active_days + 1 END,
      last_log_date = GREATEST(COALESCE(last_log_date, ${date}::date), ${date}::date),
      updated_at = NOW()
    WHERE user_id = ${userId}
  `);

  const results = await sql.transaction(queries);
  const inserted = results[0] as any[];
  return Response.json({ ok: true, id: Number(inserted[0].id) }, { status: 201 });
};

export const onRequestDelete: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const sql = neon(env.DATABASE_URL);
  const userId = data.userId;
  const id = Number(new URL(request.url).searchParams.get('id'));
  if (!Number.isInteger(id) || id <= 0) return Response.json({ error: 'ID tidak valid.' }, { status: 400 });

  // Read first so we can atomically delete + revert balance & savings goal
  const rows = await sql`
    SELECT type, amount::int8 AS amount, wallet_id, from_wallet_id, goal_id, receipt_key
    FROM transactions WHERE user_id = ${userId} AND id = ${id}
  `;
  if (!rows.length) return Response.json({ error: 'Transaksi tidak ditemukan.' }, { status: 404 });
  const t = rows[0];
  const amt = Number(t.amount);

  const queries: any[] = [
    sql`DELETE FROM transactions WHERE user_id = ${userId} AND id = ${id}`
  ];
  if (t.type === 'topup') {
    queries.push(sql`UPDATE wallets SET balance = balance - ${amt} WHERE user_id = ${userId} AND id = ${t.wallet_id}`);
    if (t.from_wallet_id && t.from_wallet_id !== t.wallet_id) {
      queries.push(sql`UPDATE wallets SET balance = balance + ${amt} WHERE user_id = ${userId} AND id = ${t.from_wallet_id}`);
    }
  } else if (t.type === 'income') {
    queries.push(sql`UPDATE wallets SET balance = balance - ${amt} WHERE user_id = ${userId} AND id = ${t.wallet_id}`);
  } else {
    queries.push(sql`UPDATE wallets SET balance = balance + ${amt} WHERE user_id = ${userId} AND id = ${t.wallet_id}`);
  }
  if (t.type === 'saving' && t.goal_id) {
    queries.push(sql`UPDATE savings_goals SET saved = GREATEST(0, saved - ${amt}) WHERE user_id = ${userId} AND id = ${t.goal_id}`);
  }

  await sql.transaction(queries);

  if (t.receipt_key && isValidReceiptKey(userId, t.receipt_key)) {
    await deleteCloudinaryImage(env, userId, t.receipt_key);
  }

  return Response.json({ ok: true });
};

export const onRequestGet: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const sql = neon(env.DATABASE_URL);
  const u = new URL(request.url);
  const limit = Math.min(200, Math.max(1, Number(u.searchParams.get('limit') || 100)));
  const before = Number(u.searchParams.get('before') || 0);
  const rows = before > 0
    ? await sql`
        SELECT id::int8 AS id, type, description AS desc, amount::int8 AS amount, wallet_id AS "walletId",
               from_wallet_id AS "fromId", category_id AS "categoryId", goal_id AS "goalId",
               to_char(tx_date, 'YYYY-MM-DD') AS date, tx_time AS time, source,
               voucher_saved::int8 AS "voucherSaved", receipt_key AS "receiptKey"
        FROM transactions WHERE user_id = ${data.userId} AND id < ${before}
        ORDER BY id DESC LIMIT ${limit + 1}`
    : await sql`
        SELECT id::int8 AS id, type, description AS desc, amount::int8 AS amount, wallet_id AS "walletId",
               from_wallet_id AS "fromId", category_id AS "categoryId", goal_id AS "goalId",
               to_char(tx_date, 'YYYY-MM-DD') AS date, tx_time AS time, source,
               voucher_saved::int8 AS "voucherSaved", receipt_key AS "receiptKey"
        FROM transactions WHERE user_id = ${data.userId}
        ORDER BY id DESC LIMIT ${limit + 1}`;
  const hasMore = rows.length > limit;
  const items = rows.slice(0, limit).map((t: any) => ({ ...t, id: Number(t.id), amount: Number(t.amount), voucherSaved: Number(t.voucherSaved || 0) }));
  return Response.json({ transactions: items, hasMore });
};
