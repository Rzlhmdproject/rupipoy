import { neon } from '@neondatabase/serverless';
import type { Env } from '../_middleware';

export const onRequestPost: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const sql = neon(env.DATABASE_URL);
  const b = await request.json<{ id?: string; name: string; balance?: number }>();
  const id = b.id || `w${Date.now()}`;
  await sql`INSERT INTO wallets (id, user_id, name, balance) VALUES (${id}, ${data.userId}, ${b.name.trim()}, ${Math.round(Number(b.balance || 0))})`;
  return Response.json({ ok: true, id }, { status: 201 });
};

export const onRequestPut: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const sql = neon(env.DATABASE_URL);
  const b = await request.json<{ id: string; name?: string; balance?: number }>();
  await sql`
    UPDATE wallets SET
      name = COALESCE(${b.name?.trim() || null}, name),
      balance = COALESCE(${typeof b.balance === 'number' ? Math.round(b.balance) : null}, balance)
    WHERE user_id = ${data.userId} AND id = ${b.id}
  `;
  return Response.json({ ok: true });
};

export const onRequestDelete: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const sql = neon(env.DATABASE_URL);
  const id = new URL(request.url).searchParams.get('id');
  if (!id) return Response.json({ error: 'ID diperlukan.' }, { status: 400 });
  await sql`DELETE FROM wallets WHERE user_id = ${data.userId} AND id = ${id}`;
  return Response.json({ ok: true });
};
