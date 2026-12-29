import type { Env } from '../_middleware';

export const onRequestGet: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const key = new URL(request.url).searchParams.get('key') || '';
  // Keamanan: pastikan user hanya bisa mengakses file miliknya sendiri
  if (!key.startsWith(`${data.userId}/`)) {
    return new Response('Forbidden', { status: 403 });
  }
  const obj = await env.RECEIPTS_BUCKET.get(key);
  if (!obj) return new Response('Not found', { status: 404 });

  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  headers.set('Cache-Control', 'private, max-age=86400');
  return new Response(obj.body, { headers });
};
