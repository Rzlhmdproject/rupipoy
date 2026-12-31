import { neon } from '@neondatabase/serverless';
import type { Env } from '../_middleware';
import { isFiniteInt } from '../_cloudinary';

const ID_RE = /^[a-zA-Z0-9_-]{1,40}$/;

export const onRequestPost: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  let b: any;
  try { b = await request.json(); } catch { return Response.json({ error: 'JSON tidak valid.' }, { status: 400 }); }
  const name = typeof b?.name === 'string' ? b.name.trim().slice(0, 40) : '';
  const rawAmt = Number(b?.amount);
  const dueDay = Math.round(Number(b?.dueDay));
  const walletId = typeof b?.walletId === 'string' ? b.walletId.trim().slice(0, 40) : '';
  if (!name || !isFiniteInt(rawAmt) || rawAmt <= 0 || !Number.isInteger(dueDay) || dueDay < 1 || dueDay > 31 || !walletId) {
    return Response.json({ error: 'Data tagihan tidak valid.' }, { status: 400 });
  }
  const id = typeof b?.id === 'string' && ID_RE.test(b.id) ? b.id : `b_${crypto.randomUUID().slice(0, 12)}`;
  const lastPaidMonth = typeof b?.lastPaidMonth === 'string' ? b.lastPaidMonth.slice(0, 10) : null;
  const sql = neon(env.DATABASE_URL);
  await sql`
    INSERT INTO recurring_bills (id, user_id, name, amount, due_day, wallet_id, category_id, last_paid_month)
    VALUES (${id}, ${data.userId}, ${name}, ${Math.round(rawAmt)}, ${dueDay}, ${walletId}, 'bills', ${lastPaidMonth})
    ON CONFLICT (user_id, id) DO UPDATE SET
      name = EXCLUDED.name, amount = EXCLUDED.amount, due_day = EXCLUDED.due_day,
      wallet_id = EXCLUDED.wallet_id, last_paid_month = EXCLUDED.last_paid_month
  `;
  return Response.json({ ok: true, id }, { status: 201 });
};

export const onRequestPut: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  let b: any;
  try { b = await request.json(); } catch { return Response.json({ error: 'JSON tidak valid.' }, { status: 400 }); }
  if (typeof b?.id !== 'string' || !b.id) return Response.json({ error: 'ID diperlukan.' }, { status: 400 });
  const lastPaidMonth = typeof b?.lastPaidMonth === 'string' ? b.lastPaidMonth.slice(0, 10) : null;
  const sql = neon(env.DATABASE_URL);
  await sql`UPDATE recurring_bills SET last_paid_month = COALESCE(${lastPaidMonth}, last_paid_month) WHERE user_id = ${data.userId} AND id = ${b.id}`;
  return Response.json({ ok: true });
};

export const onRequestDelete: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!id) return Response.json({ error: 'ID diperlukan.' }, { status: 400 });
  const sql = neon(env.DATABASE_URL);
  await sql`DELETE FROM recurring_bills WHERE user_id = ${data.userId} AND id = ${id}`;
  return Response.json({ ok: true });
};
