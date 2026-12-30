import { neon } from '@neondatabase/serverless';
import type { Env } from '../_middleware';
import { getClerkEmail, isAdminEmail } from '../_auth';

async function requireAdmin(env: Env, userId: string): Promise<boolean> {
  const email = await getClerkEmail(env, userId);
  return isAdminEmail(email);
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
  const b = await request.json<{ userId: string; status: 'pending' | 'approved' | 'rejected' }>();
  if (!b.userId || !['pending', 'approved', 'rejected'].includes(b.status)) {
    return Response.json({ error: 'Parameter tidak valid.' }, { status: 400 });
  }
  const sql = neon(env.DATABASE_URL);
  await sql`
    UPDATE profiles SET status = ${b.status}, updated_at = NOW()
    WHERE user_id = ${b.userId} AND role != 'admin'
  `;
  return Response.json({ ok: true });
};
