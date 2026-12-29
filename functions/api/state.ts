import { neon } from '@neondatabase/serverless';
import type { Env } from '../_middleware';

export const onRequestGet: PagesFunction<Env, any, { userId: string }> = async ({ env, data }) => {
  const sql = neon(env.DATABASE_URL);
  const userId = data.userId;

  // Pastikan profil & data awal tersedia saat login pertama kali
  const existing = await sql`SELECT * FROM profiles WHERE user_id = ${userId}`;
  if (!existing.length) {
    await sql`INSERT INTO profiles (user_id, display_name) VALUES (${userId}, 'Pengguna') ON CONFLICT DO NOTHING`;
    await sql`INSERT INTO wallets (id, user_id, name, balance) VALUES
      ('bank', ${userId}, 'Rekening Utama', 0),
      ('ewallet', ${userId}, 'E-Wallet', 0),
      ('cash', ${userId}, 'Dompet Tunai', 0)
      ON CONFLICT DO NOTHING`;
    // User menambahkan budget sesuai kebutuhan di tab Rencana
  }

  const [profiles, wallets, budgetsRows, goals, txRows] = await Promise.all([
    sql`SELECT * FROM profiles WHERE user_id = ${userId}`,
    sql`SELECT id, name, balance::int8 AS balance FROM wallets WHERE user_id = ${userId} ORDER BY created_at ASC`,
    sql`SELECT category_id, limit_amt::int8 AS limit_amt FROM budgets WHERE user_id = ${userId}`,
    sql`SELECT id, name, saved::int8 AS saved, target::int8 AS target FROM savings_goals WHERE user_id = ${userId} ORDER BY created_at ASC`,
    sql`SELECT id::int8 AS id, type, description AS desc, amount::int8 AS amount, wallet_id AS "walletId",
               from_wallet_id AS "fromId", category_id AS "categoryId", goal_id AS "goalId",
               to_char(tx_date, 'YYYY-MM-DD') AS date, tx_time AS time, source,
               voucher_saved::int8 AS "voucherSaved", receipt_key AS "receiptKey"
        FROM transactions WHERE user_id = ${userId}
        ORDER BY tx_date DESC, tx_time DESC, id DESC LIMIT 500`
  ]);

  const p = profiles[0];
  const budgets: Record<string, number> = {};
  for (const b of budgetsRows) budgets[b.category_id] = Number(b.limit_amt);

  return Response.json({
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
    transactions: txRows.map(t => ({ ...t, id: Number(t.id), amount: Number(t.amount), voucherSaved: Number(t.voucherSaved || 0) }))
  });
};
