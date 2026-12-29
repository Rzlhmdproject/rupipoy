import { verifyToken } from '@clerk/backend';

export interface Env {
  DATABASE_URL: string;
  CLERK_SECRET_KEY: string;
  CLERK_PUBLISHABLE_KEY: string;
  RECEIPTS_BUCKET: R2Bucket;
}

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export const onRequest: PagesFunction<Env, any, { userId: string }> = async (ctx) => {
  const url = new URL(ctx.request.url);
  if (!url.pathname.startsWith('/api/')) return ctx.next();

  if (ctx.request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS });
  }

  // Endpoint publik opsional (health check & public Clerk key untuk frontend)
  if (url.pathname === '/api/config') {
    return Response.json(
      { clerkPublishableKey: ctx.env.CLERK_PUBLISHABLE_KEY || '' },
      { headers: CORS }
    );
  }

  const auth = ctx.request.headers.get('Authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  if (!token) {
    return Response.json({ error: 'Unauthorized: silakan login dulu.' }, { status: 401, headers: CORS });
  }

  try {
    const payload = await verifyToken(token, { secretKey: ctx.env.CLERK_SECRET_KEY });
    if (!payload?.sub) throw new Error('Invalid token subject');
    ctx.data.userId = payload.sub;
    const res = await ctx.next();
    const out = new Response(res.body, res);
    Object.entries(CORS).forEach(([k, v]) => out.headers.set(k, v));
    return out;
  } catch {
    return Response.json({ error: 'Sesi tidak valid atau kedaluwarsa.' }, { status: 401, headers: CORS });
  }
};
