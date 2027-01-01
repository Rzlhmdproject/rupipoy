import { deleteCloudinaryImage } from '../_cloudinary';
import { neon } from '@neondatabase/serverless';
import type { Env } from '../_middleware';

export const onRequestPut: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const sql = neon(env.DATABASE_URL);
  const body = await request.json<{ profileName?: string; hideBalance?: boolean; showWeeklyCheckin?: boolean }>();

  const rows = await sql`
    UPDATE profiles SET
      display_name = COALESCE(${body.profileName?.trim() || null}, display_name),
      hide_balance = COALESCE(${typeof body.hideBalance === 'boolean' ? body.hideBalance : null}, hide_balance),
      show_weekly_checkin = COALESCE(${typeof body.showWeeklyCheckin === 'boolean' ? body.showWeeklyCheckin : null}, show_weekly_checkin),
      updated_at = NOW()
    WHERE user_id = ${data.userId}
    RETURNING display_name, hide_balance, show_weekly_checkin
  `;
  return Response.json({ ok: true, profile: rows[0] });
};

export const onRequestDelete: PagesFunction<Env, any, { userId: string }> = async ({ env, data }) => {
  const sql = neon(env.DATABASE_URL);
  const userId = data.userId;
  const receipts = await sql`SELECT receipt_key FROM transactions WHERE user_id = ${userId} AND receipt_key IS NOT NULL`;
  for (const r of receipts) {
    if (r.receipt_key) await deleteCloudinaryImage(env, userId, String(r.receipt_key));
  }
  // ON DELETE CASCADE clears wallets, budgets, savings_goals, transactions, recurring_bills, debts
  await sql`DELETE FROM profiles WHERE user_id = ${userId}`;
  return Response.json({ ok: true });
};
