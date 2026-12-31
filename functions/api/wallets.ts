import { neon } from '@neondatabase/serverless';
import type { Env } from '../_middleware';
import { isFiniteInt } from '../_cloudinary';

const ID_RE = /^[a-zA-Z0-9_-]{1,32}$/;

export const onRequestPost: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  let b: any;
  try { b = await request.json(); } catch { return Response.json({ error: 'JSON tidak valid.' }, { status: 400 }); }
  const name = typeof b?.name === 'string' ? b.name.trim().slice(0, 40) : '';
  const rawBal = b?.balance === undefined || b?.balance === null ? 0 : Number(b.balance);
  if (!name || !isFiniteInt(rawBal)) {
    return Response.json({ error: 'Nama atau saldo dompet tidak valid.' }, { status: 400 });
  }
  const id = typeof b?.id === 'string' && ID_RE.test(b.id) ? b.id : `w_${crypto.randomUUID().slice(0, 12)}`;
  const sql = neon(env.DATABASE_URL);
  await sql`INSERT INTO wallets (id, user_id, name, balance) VALUES (${id}, ${data.userId}, ${name}, ${Math.round(rawBal)})`;
  return Response.json({ ok: true, id }, { status: 201 });
};

export const onRequestPut: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  let b: any;
  try { b = await request.json(); } catch { return Response.json({ error: 'JSON tidak valid.' }, { status: 400 }); }
  if (typeof b?.id !== 'string' || !b.id) return Response.json({ error: 'ID tidak valid.' }, { status: 400 });
  const name = typeof b?.name === 'string' && b.name.trim() ? b.name.trim().slice(0, 40) : null;
  const hasBal = b?.balance !== undefined && b?.balance !== null;
  if (hasBal && !isFiniteInt(Number(b.balance))) return Response.json({ error: 'Saldo tidak valid.' }, { status: 400 });
  const sql = neon(env.DATABASE_URL);
  await sql`
    UPDATE wallets SET
      name = COALESCE(${name}, name),
      balance = COALESCE(${hasBal ? Math.round(Number(b.balance)) : null}, balance)
    WHERE user_id = ${data.userId} AND id = ${b.id}
  `;
  return Response.json({ ok: true });
};

export const onRequestDelete: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!id) return Response.json({ error: 'ID diperlukan.' }, { status: 400 });
  const sql = neon(env.DATABASE_URL);
  const refs = await sql`
    SELECT 1 FROM transactions
    WHERE user_id = ${data.userId} AND (wallet_id = ${id} OR from_wallet_id = ${id})
    LIMIT 1
  `;
  if (refs.length) {
    return Response.json({ error: 'Dompet masih dipakai di riwayat transaksi.' }, { status: 409 });
  }
  await sql`DELETE FROM wallets WHERE user_id = ${data.userId} AND id = ${id}`;
  return Response.json({ ok: true });
};
