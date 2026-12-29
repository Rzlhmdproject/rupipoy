import { neon } from '@neondatabase/serverless';
import type { Env } from '../_middleware';

async function sha1Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hash = await crypto.subtle.digest('SHA-1', data);
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('');
}

async function deleteCloudinaryImage(env: Env, publicId: string) {
  if (!env.CLOUDINARY_CLOUD_NAME || !env.CLOUDINARY_API_KEY || !env.CLOUDINARY_API_SECRET) return;
  const timestamp = String(Math.floor(Date.now() / 1000));
  const sig = await sha1Hex(`public_id=${publicId}&timestamp=${timestamp}${env.CLOUDINARY_API_SECRET}`);
  const form = new FormData();
  form.append('public_id', publicId);
  form.append('api_key', env.CLOUDINARY_API_KEY);
  form.append('timestamp', timestamp);
  form.append('signature', sig);
  await fetch(`https://api.cloudinary.com/v1_1/${env.CLOUDINARY_CLOUD_NAME}/image/destroy`, {
    method: 'POST',
    body: form
  }).catch(() => {});
}

export const onRequestPost: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const sql = neon(env.DATABASE_URL);
  const userId = data.userId;
  const b = await request.json<any>();
  const amount = Math.round(Number(b.amount || 0));
  if (!b.type || !amount || amount <= 0 || !b.walletId || !b.date) {
    return Response.json({ error: 'Data transaksi tidak lengkap.' }, { status: 400 });
  }

  const inserted = await sql`
    INSERT INTO transactions (
      user_id, type, description, amount, wallet_id, from_wallet_id,
      category_id, goal_id, tx_date, tx_time, source, voucher_saved, receipt_key
    ) VALUES (
      ${userId}, ${b.type}, ${(b.desc || 'Transaksi').slice(0, 80)}, ${amount},
      ${b.walletId}, ${b.fromId || null}, ${b.categoryId || 'food'},
      ${b.goalId || null}, ${b.date}, ${b.time || '00:00'},
      ${b.source || 'Manual'}, ${Math.max(0, Math.round(Number(b.voucherSaved || 0)))},
      ${b.receiptKey || null}
    )
    RETURNING id::int8 AS id
  `;

  if (b.type === 'topup') {
    await sql`UPDATE wallets SET balance = balance + ${amount} WHERE user_id = ${userId} AND id = ${b.walletId}`;
    if (b.fromId && b.fromId !== b.walletId) {
      await sql`UPDATE wallets SET balance = balance - ${amount} WHERE user_id = ${userId} AND id = ${b.fromId}`;
    }
  } else if (b.type === 'income') {
    await sql`UPDATE wallets SET balance = balance + ${amount} WHERE user_id = ${userId} AND id = ${b.walletId}`;
  } else {
    await sql`UPDATE wallets SET balance = balance - ${amount} WHERE user_id = ${userId} AND id = ${b.walletId}`;
  }

  if (b.type === 'saving' && b.goalId) {
    await sql`UPDATE savings_goals SET saved = saved + ${amount} WHERE user_id = ${userId} AND id = ${b.goalId}`;
  }

  await sql`
    UPDATE profiles SET
      streak_days = CASE
        WHEN last_log_date = ${b.date}::date THEN streak_days
        WHEN last_log_date = (${b.date}::date - INTERVAL '1 day')::date THEN streak_days + 1
        ELSE 1
      END,
      streak_best = GREATEST(streak_best, CASE
        WHEN last_log_date = ${b.date}::date THEN streak_days
        WHEN last_log_date = (${b.date}::date - INTERVAL '1 day')::date THEN streak_days + 1
        ELSE 1
      END),
      total_active_days = CASE WHEN last_log_date = ${b.date}::date THEN total_active_days ELSE total_active_days + 1 END,
      last_log_date = GREATEST(COALESCE(last_log_date, ${b.date}::date), ${b.date}::date),
      updated_at = NOW()
    WHERE user_id = ${userId}
  `;

  return Response.json({ ok: true, id: Number(inserted[0].id) }, { status: 201 });
};

export const onRequestDelete: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const sql = neon(env.DATABASE_URL);
  const userId = data.userId;
  const id = Number(new URL(request.url).searchParams.get('id'));
  if (!id) return Response.json({ error: 'ID tidak valid.' }, { status: 400 });

  const rows = await sql`
    DELETE FROM transactions WHERE user_id = ${userId} AND id = ${id}
    RETURNING type, amount::int8 AS amount, wallet_id, from_wallet_id, goal_id, receipt_key
  `;
  if (!rows.length) return Response.json({ error: 'Transaksi tidak ditemukan.' }, { status: 404 });
  const t = rows[0];
  const amt = Number(t.amount);

  if (t.type === 'topup') {
    await sql`UPDATE wallets SET balance = balance - ${amt} WHERE user_id = ${userId} AND id = ${t.wallet_id}`;
    if (t.from_wallet_id && t.from_wallet_id !== t.wallet_id) {
      await sql`UPDATE wallets SET balance = balance + ${amt} WHERE user_id = ${userId} AND id = ${t.from_wallet_id}`;
    }
  } else if (t.type === 'income') {
    await sql`UPDATE wallets SET balance = balance - ${amt} WHERE user_id = ${userId} AND id = ${t.wallet_id}`;
  } else {
    await sql`UPDATE wallets SET balance = balance + ${amt} WHERE user_id = ${userId} AND id = ${t.wallet_id}`;
  }

  if (t.type === 'saving' && t.goal_id) {
    await sql`UPDATE savings_goals SET saved = GREATEST(0, saved - ${amt}) WHERE user_id = ${userId} AND id = ${t.goal_id}`;
  }

  if (t.receipt_key) {
    await deleteCloudinaryImage(env, t.receipt_key);
  }

  return Response.json({ ok: true });
};
