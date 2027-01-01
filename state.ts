import { neon } from '@neondatabase/serverless';
import type { Env } from '../_middleware';
import { getVerifiedClerkEmail, isAdminIdentity } from '../_auth';

export const onRequestGet: PagesFunction<Env, any, { userId: string }> = async ({ env, data }) => {
  const sql = neon(env.DATABASE_URL);
  const userId = data.userId;

  const email = await getVerifiedClerkEmail(env, userId);
  const adminFlag = isAdminIdentity(env, userId, email);

  const existing = await sql`SELECT * FROM profiles WHERE user_id = ${userId}`;
  if (!existing.length) {
    await sql.transaction([
      sql`
        INSERT INTO profiles (user_id, email, display_name, role, status)
        VALUES (${userId}, ${email || null}, 'Pengguna', ${adminFlag ? 'admin' : 'user'}, ${adminFlag ? 'approved' : 'pending'})
        ON CONFLICT DO NOTHING
      `,
      sql`
        INSERT INTO wallets (id, user_id, name, balance) VALUES
          ('bank', ${userId}, 'Rekening Utama', 0),
          ('ewallet', ${userId}, 'E-Wallet', 0),
          ('cash', ${userId}, 'Dompet Tunai', 0)
        ON CONFLICT DO NOTHING
      `,
    ]);
  } else if (adminFlag && (existing[0].role !== 'admin' || existing[0].status !== 'approved' || (email && existing[0].email !== email))) {
    await sql`UPDATE profiles SET role = 'admin', status = 'approved', email = ${email || existing[0].email} WHERE user_id = ${userId}`;
  } else if (email && !existing[0].email) {
    await sql`UPDATE profiles SET email = ${email} WHERE user_id = ${userId}`;
  }

  const profiles = await sql`SELECT * FROM profiles WHERE user_id = ${userId}`;
  const p = profiles[0];
  const role = adminFlag ? 'admin' : 'user';
  const accessStatus = adminFlag ? 'approved' : (p.status || 'pending');

  if (accessStatus !== 'approved') {
    return Response.json({
      accessStatus,
      role,
      email: p.email || email,
      orderNote: p.order_note || '',
      profileName: p.display_name || 'Pengguna'
    });
  }

  const [wallets, budgetsRows, goals, txRows, pendingRows] = await Promise.all([
    sql`SELECT id, name, balance::int8 AS balance FROM wallets WHERE user_id = ${userId} ORDER BY created_at ASC`,
    sql`SELECT category_id, limit_amt::int8 AS limit_amt FROM budgets WHERE user_id = ${userId}`,
    sql`SELECT id, name, saved::int8 AS saved, target::int8 AS target FROM savings_goals WHERE user_id = ${userId} ORDER BY created_at ASC`,
    sql`SELECT id::int8 AS id, type, description AS desc, amount::int8 AS amount, wallet_id AS "walletId",
               from_wallet_id AS "fromId", category_id AS "categoryId", goal_id AS "goalId",
               to_char(tx_date, 'YYYY-MM-DD') AS date, tx_time AS time, source,
               voucher_saved::int8 AS "voucherSaved", receipt_key AS "receiptKey"
        FROM transactions WHERE user_id = ${userId}
        ORDER BY tx_date DESC, tx_time DESC, id DESC LIMIT 501`,
    adminFlag ? sql`SELECT COUNT(*)::int AS cnt FROM profiles WHERE status = 'pending'` : Promise.resolve([{ cnt: 0 }])
  ]);

  let billsRows: any[] = [];
  let debtsRows: any[] = [];
  try {
    billsRows = await sql`SELECT id, name, amount::int8 AS amount, due_day AS "dueDay", wallet_id AS "walletId", category_id AS "categoryId", last_paid_month AS "lastPaidMonth" FROM recurring_bills WHERE user_id = ${userId} ORDER BY created_at ASC`;
    debtsRows = await sql`SELECT id, kind, person, amount::int8 AS amount, to_char(due_date, 'YYYY-MM-DD') AS "dueDate", phone, note, status FROM debts WHERE user_id = ${userId} ORDER BY created_at DESC`;
  } catch {}
  const hasMoreTx = txRows.length > 500;
  const txSliced = txRows.slice(0, 500);
  const budgets: Record<string, number> = {};
  for (const b of budgetsRows) budgets[b.category_id] = Number(b.limit_amt);

  return Response.json({
    accessStatus,
    role,
    email: p.email || email,
    pendingCount: Number(pendingRows[0]?.cnt || 0),
    profileName: p.display_name,
    hideBalance: p.hide_balance,
    streakDays: p.streak_days,
    streakBest: p.streak_best,
    totalActiveDays: p.total_active_days,
    lastLogDate: p.last_log_date ? String(p.last_log_date).slice(0, 10) : null,
    showWeeklyCheckin: p.show_weekly_checkin,
    wallets: wallets.map(w => ({ ...w, balance: Number(w.balance) })),
    budgets,
    savingsGoals: goals.map(g => ({ ...g, saved: Number(g.saved), target: Number(g.target) })),
    transactions: txSliced.map(t => ({ ...t, id: Number(t.id), amount: Number(t.amount), voucherSaved: Number(t.voucherSaved || 0) })),
    hasMoreTx,
    recurringBills: billsRows.map(b => ({ ...b, amount: Number(b.amount) })),
    debts: debtsRows.map(d => ({ ...d, amount: Number(d.amount) }))
  });
};
