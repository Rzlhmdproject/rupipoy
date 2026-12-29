import { neon } from '@neondatabase/serverless';
import type { Env } from '../_middleware';

export const onRequestPut: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const sql = neon(env.DATABASE_URL);
  const b = await request.json<{ categoryId: string; limit: number }>();
  const lim = Math.max(10000, Math.round(Number(b.limit || 0)));
  await sql`
    INSERT INTO budgets (user_id, category_id, limit_amt)
    VALUES (${data.userId}, ${b.categoryId}, ${lim})
    ON CONFLICT (user_id, category_id) DO UPDATE SET limit_amt = EXCLUDED.limit_amt
  `;
  return Response.json({ ok: true });
};

export const onRequestDelete: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const sql = neon(env.DATABASE_URL);
  const categoryId = new URL(request.url).searchParams.get('categoryId');
  if (!categoryId) return Response.json({ error: 'categoryId diperlukan.' }, { status: 400 });
  await sql`DELETE FROM budgets WHERE user_id = ${data.userId} AND category_id = ${categoryId}`;
  return Response.json({ ok: true });
};
