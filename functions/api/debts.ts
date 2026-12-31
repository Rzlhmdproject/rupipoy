import { neon } from '@neondatabase/serverless';
import type { Env } from '../_middleware';
import { isFiniteInt } from '../_cloudinary';

const ID_RE = /^[a-zA-Z0-9_-]{1,40}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export const onRequestPost: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  let b: any;
  try { b = await request.json(); } catch { return Response.json({ error: 'JSON tidak valid.' }, { status: 400 }); }
  const kind = b?.kind === 'hutang' ? 'hutang' : b?.kind === 'piutang' ? 'piutang' : '';
  const person = typeof b?.person === 'string' ? b.person.trim().slice(0, 40) : '';
  const rawAmt = Number(b?.amount);
  const dueDate = typeof b?.dueDate === 'string' && DATE_RE.test(b.dueDate.trim()) ? b.dueDate.trim() : null;
  const phone = typeof b?.phone === 'string' ? b.phone.trim().slice(0, 20) : null;
  const note = typeof b?.note === 'string' ? b.note.trim().slice(0, 80) : null;
  const status = b?.status === 'paid' ? 'paid' : 'open';
  if (!kind || !person || !isFiniteInt(rawAmt) || rawAmt <= 0) {
    return Response.json({ error: 'Data hutang/piutang tidak valid.' }, { status: 400 });
  }
  const id = typeof b?.id === 'string' && ID_RE.test(b.id) ? b.id : `d_${crypto.randomUUID().slice(0, 12)}`;
  const sql = neon(env.DATABASE_URL);
  await sql`
    INSERT INTO debts (id, user_id, kind, person, amount, due_date, phone, note, status)
    VALUES (${id}, ${data.userId}, ${kind}, ${person}, ${Math.round(rawAmt)}, ${dueDate}, ${phone}, ${note}, ${status})
    ON CONFLICT (user_id, id) DO UPDATE SET
      kind = EXCLUDED.kind, person = EXCLUDED.person, amount = EXCLUDED.amount,
      due_date = EXCLUDED.due_date, phone = EXCLUDED.phone, note = EXCLUDED.note, status = EXCLUDED.status
  `;
  return Response.json({ ok: true, id }, { status: 201 });
};

export const onRequestPut: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  let b: any;
  try { b = await request.json(); } catch { return Response.json({ error: 'JSON tidak valid.' }, { status: 400 }); }
  if (typeof b?.id !== 'string' || !b.id || !['open', 'paid'].includes(b.status)) {
    return Response.json({ error: 'Parameter tidak valid.' }, { status: 400 });
  }
  const sql = neon(env.DATABASE_URL);
  await sql`UPDATE debts SET status = ${b.status} WHERE user_id = ${data.userId} AND id = ${b.id}`;
  return Response.json({ ok: true });
};

export const onRequestDelete: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!id) return Response.json({ error: 'ID diperlukan.' }, { status: 400 });
  const sql = neon(env.DATABASE_URL);
  await sql`DELETE FROM debts WHERE user_id = ${data.userId} AND id = ${id}`;
  return Response.json({ ok: true });
};
