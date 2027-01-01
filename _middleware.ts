import { verifyToken } from '@clerk/backend';
import { neon } from '@neondatabase/serverless';
import { getVerifiedClerkEmail, isAdminIdentity } from './_auth';

export interface Env {
  DATABASE_URL: string;
  CLERK_SECRET_KEY: string;
  CLERK_PUBLISHABLE_KEY: string;
  ADMIN_USER_ID?: string;
  CLOUDINARY_CLOUD_NAME?: string;
  CLOUDINARY_API_KEY?: string;
  CLOUDINARY_API_SECRET?: string;
}

const SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Cache-Control': 'no-store',
};

function buildHeaders(req: Request, url: URL): Record<string, string> {
  const origin = req.headers.get('Origin') || '';
  const allowOrigin = origin && origin === url.origin ? origin : url.origin;
  return {
    ...SECURITY_HEADERS,
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Vary': 'Origin',
  };
}

const APPROVAL_EXEMPT = new Set(['/api/config', '/api/state', '/api/order-note', '/api/admin']);

export const onRequest: PagesFunction<Env, any, { userId: string }> = async (ctx) => {
  const url = new URL(ctx.request.url);
  if (!url.pathname.startsWith('/api/')) return ctx.next();

  const headers = buildHeaders(ctx.request, url);

  if (ctx.request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  if (url.pathname === '/api/config') {
    return Response.json(
      { clerkPublishableKey: ctx.env.CLERK_PUBLISHABLE_KEY || '' },
      { headers }
    );
  }

  const auth = ctx.request.headers.get('Authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  if (!token) {
    return Response.json({ error: 'Unauthorized: silakan login dulu.' }, { status: 401, headers });
  }

  let userId = '';
  try {
    const payload = await verifyToken(token, {
      secretKey: ctx.env.CLERK_SECRET_KEY,
      authorizedParties: [url.origin],
    });
    if (!payload?.sub) throw new Error('Invalid token subject');
    userId = payload.sub;
    ctx.data.userId = userId;
  } catch {
    return Response.json({ error: 'Sesi tidak valid atau kedaluwarsa.' }, { status: 401, headers });
  }

  try {
    // Central approval gate for all protected API mutations/uploads/reads
    if (!APPROVAL_EXEMPT.has(url.pathname)) {
      const sql = neon(ctx.env.DATABASE_URL);
      const rows = await sql`SELECT status FROM profiles WHERE user_id = ${userId}`;
      let allowed = rows.length > 0 && rows[0].status === 'approved';
      if (!allowed) {
        const email = await getVerifiedClerkEmail(ctx.env, userId);
        allowed = isAdminIdentity(ctx.env, userId, email);
      }
      if (!allowed) {
        return Response.json({ error: 'Akun belum disetujui admin.' }, { status: 403, headers });
      }
    }

    const res = await ctx.next();
    const out = new Response(res.body, res);
    Object.entries(headers).forEach(([k, v]) => out.headers.set(k, v));
    return out;
  } catch (err) {
    console.error('API Error:', url.pathname, err);
    return Response.json({ error: 'Terjadi kesalahan server.' }, { status: 500, headers });
  }
};
