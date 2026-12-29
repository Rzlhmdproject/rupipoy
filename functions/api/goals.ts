import { neon } from '@neondatabase/serverless';
import type { Env } from '../_middleware';

export const onRequestPost: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const sql = neon(env.DATABASE_URL);
  const b = await request.json<{ id?: string; name: string; target: number; saved?: number }>();
  const id = b.id || `g${Date.now()}`;
  await sql`INSERT INTO savings_goals (id, user_id, name, saved, target)
    VALUES (${id}, ${data.userId}, ${b.name.trim()}, ${Math.max(0, Math.round(Number(b.saved || 0)))}, ${Math.max(1, Math.round(Number(b.target || 1)))})`;
  return Response.json({ ok: true, id }, { status: 201 });
};

export const onRequestPut: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const sql = neon(env.DATABASE_URL);
  const b = await request.json<{ id: string; name?: string; target?: number }>();
  await sql`
    UPDATE savings_goals SET
      name = COALESCE(${b.name?.trim() || null}, name),
      target = COALESCE(${typeof b.target === 'number' ? Math.max(1, Math.round(b.target)) : null}, target)
    WHERE user_id = ${data.userId} AND id = ${b.id}
  `;
  return Response.json({ ok: true });
};

export const onRequestDelete: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const sql = neon(env.DATABASE_URL);
  const id = new URL(request.url).searchParams.get('id');
  if (!id) return Response.json({ error: 'ID diperlukan.' }, { status: 400 });
  await sql`DELETE FROM savings_goals WHERE user_id = ${data.userId} AND id = ${id}`;
  return Response.json({ ok: true });
};
