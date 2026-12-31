import { neon } from '@neondatabase/serverless';
import type { Env } from '../_middleware';
import { isFiniteInt } from '../_cloudinary';

const ID_RE = /^[a-zA-Z0-9_-]{1,32}$/;

export const onRequestPost: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  let b: any;
  try { b = await request.json(); } catch { return Response.json({ error: 'JSON tidak valid.' }, { status: 400 }); }
  const name = typeof b?.name === 'string' ? b.name.trim().slice(0, 40) : '';
  const rawTarget = Number(b?.target);
  const rawSaved = b?.saved === undefined || b?.saved === null ? 0 : Number(b.saved);
  if (!name || !isFiniteInt(rawTarget) || rawTarget < 1 || !isFiniteInt(rawSaved) || rawSaved < 0) {
    return Response.json({ error: 'Nama atau target tabungan tidak valid.' }, { status: 400 });
  }
  const id = typeof b?.id === 'string' && ID_RE.test(b.id) ? b.id : `g_${crypto.randomUUID().slice(0, 12)}`;
  const sql = neon(env.DATABASE_URL);
  await sql`INSERT INTO savings_goals (id, user_id, name, saved, target)
    VALUES (${id}, ${data.userId}, ${name}, ${Math.round(rawSaved)}, ${Math.round(rawTarget)})`;
  return Response.json({ ok: true, id }, { status: 201 });
};

export const onRequestPut: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  let b: any;
  try { b = await request.json(); } catch { return Response.json({ error: 'JSON tidak valid.' }, { status: 400 }); }
  if (typeof b?.id !== 'string' || !b.id) return Response.json({ error: 'ID tidak valid.' }, { status: 400 });
  const name = typeof b?.name === 'string' && b.name.trim() ? b.name.trim().slice(0, 40) : null;
  const hasTarget = b?.target !== undefined && b?.target !== null;
  const hasSaved = b?.saved !== undefined && b?.saved !== null;
  if (hasTarget && (!isFiniteInt(Number(b.target)) || Number(b.target) < 1)) {
    return Response.json({ error: 'Target tidak valid.' }, { status: 400 });
  }
  if (hasSaved && (!isFiniteInt(Number(b.saved)) || Number(b.saved) < 0)) {
    return Response.json({ error: 'Nominal tersimpan tidak valid.' }, { status: 400 });
  }
  const sql = neon(env.DATABASE_URL);
  await sql`
    UPDATE savings_goals SET
      name = COALESCE(${name}, name),
      target = COALESCE(${hasTarget ? Math.round(Number(b.target)) : null}, target),
      saved = COALESCE(${hasSaved ? Math.round(Number(b.saved)) : null}, saved)
    WHERE user_id = ${data.userId} AND id = ${b.id}
  `;
  return Response.json({ ok: true });
};

export const onRequestDelete: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!id) return Response.json({ error: 'ID diperlukan.' }, { status: 400 });
  const sql = neon(env.DATABASE_URL);
  const refs = await sql`SELECT 1 FROM transactions WHERE user_id = ${data.userId} AND goal_id = ${id} LIMIT 1`;
  if (refs.length) {
    return Response.json({ error: 'Target tabungan masih memiliki riwayat setoran.' }, { status: 409 });
  }
  await sql`DELETE FROM savings_goals WHERE user_id = ${data.userId} AND id = ${id}`;
  return Response.json({ ok: true });
};
