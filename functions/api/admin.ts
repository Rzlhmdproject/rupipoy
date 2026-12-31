import { neon } from '@neondatabase/serverless';
import type { Env } from '../_middleware';
import { getVerifiedClerkEmail, isAdminIdentity } from '../_auth';

async function requireAdmin(env: Env, userId: string): Promise<boolean> {
  const email = await getVerifiedClerkEmail(env, userId);
  return isAdminIdentity(env, userId, email);
}

export const onRequestGet: PagesFunction<Env, any, { userId: string }> = async ({ env, data }) => {
  if (!(await requireAdmin(env, data.userId))) {
    return Response.json({ error: 'Forbidden: khusus admin.' }, { status: 403 });
  }
  const sql = neon(env.DATABASE_URL);
  const users = await sql`
    SELECT user_id, email, display_name, role, status, order_note,
           to_char(created_at, 'YYYY-MM-DD HH24:MI') AS created_at
    FROM profiles
    ORDER BY (status = 'pending') DESC, created_at DESC
  `;
  return Response.json({ users });
};

export const onRequestPut: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  if (!(await requireAdmin(env, data.userId))) {
    return Response.json({ error: 'Forbidden: khusus admin.' }, { status: 403 });
  }
  let b: any;
  try { b = await request.json(); } catch { return Response.json({ error: 'JSON tidak valid.' }, { status: 400 }); }
  if (!b?.userId || typeof b.userId !== 'string' || !['pending', 'approved', 'rejected'].includes(b.status)) {
    return Response.json({ error: 'Parameter tidak valid.' }, { status: 400 });
  }
  const sql = neon(env.DATABASE_URL);
  await sql`
    UPDATE profiles SET status = ${b.status}, updated_at = NOW()
    WHERE user_id = ${b.userId} AND role != 'admin'
  `;
  return Response.json({ ok: true });
};
