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
