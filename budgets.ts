import { neon } from '@neondatabase/serverless';
import type { Env } from '../_middleware';
import { isFiniteInt } from '../_cloudinary';

export const onRequestPut: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  let b: any;
  try { b = await request.json(); } catch { return Response.json({ error: 'JSON tidak valid.' }, { status: 400 }); }
  const categoryId = typeof b?.categoryId === 'string' ? b.categoryId.trim().slice(0, 40) : '';
  const rawLim = Number(b?.limit);
  if (!categoryId || !isFiniteInt(rawLim) || rawLim < 10000) {
    return Response.json({ error: 'Kategori atau batas anggaran minimal Rp 10.000.' }, { status: 400 });
  }
  const lim = Math.round(rawLim);
  const sql = neon(env.DATABASE_URL);
  await sql`
    INSERT INTO budgets (user_id, category_id, limit_amt)
    VALUES (${data.userId}, ${categoryId}, ${lim})
    ON CONFLICT (user_id, category_id) DO UPDATE SET limit_amt = EXCLUDED.limit_amt
  `;
  return Response.json({ ok: true });
};

export const onRequestDelete: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const categoryId = new URL(request.url).searchParams.get('categoryId') || '';
  if (!categoryId) return Response.json({ error: 'categoryId diperlukan.' }, { status: 400 });
  const sql = neon(env.DATABASE_URL);
  await sql`DELETE FROM budgets WHERE user_id = ${data.userId} AND category_id = ${categoryId}`;
  return Response.json({ ok: true });
};
