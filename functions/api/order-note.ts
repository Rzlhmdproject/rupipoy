import { neon } from '@neondatabase/serverless';
import type { Env } from '../_middleware';

export const onRequestPut: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const sql = neon(env.DATABASE_URL);
  const b = await request.json<{ orderNote?: string }>();
  const note = String(b.orderNote || '').trim().slice(0, 160);
  await sql`UPDATE profiles SET order_note = ${note}, updated_at = NOW() WHERE user_id = ${data.userId}`;
  return Response.json({ ok: true, orderNote: note });
};
