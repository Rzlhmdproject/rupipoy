import type { Env } from '../_middleware';

export const onRequestPost: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  if (!env.RECEIPTS_BUCKET) {
    return Response.json({ error: 'R2 RECEIPTS_BUCKET belum di-bind di Cloudflare Pages.' }, { status: 500 });
  }

  const form = await request.formData();
  const file = form.get('file');
  if (!(file instanceof File)) {
    return Response.json({ error: 'File gambar struk tidak ditemukan.' }, { status: 400 });
  }
  if (!file.type.startsWith('image/')) {
    return Response.json({ error: 'Hanya file gambar yang diizinkan.' }, { status: 400 });
  }
  if (file.size > 5 * 1024 * 1024) {
    return Response.json({ error: 'Ukuran gambar maksimal 5 MB.' }, { status: 400 });
  }

  const ext = file.type === 'image/png' ? 'png' : (file.type === 'image/webp' ? 'webp' : 'jpg');
  const key = `${data.userId}/${crypto.randomUUID()}.${ext}`;

  await env.RECEIPTS_BUCKET.put(key, await file.arrayBuffer(), {
    httpMetadata: { contentType: file.type },
    customMetadata: { userId: data.userId }
  });

  return Response.json({ ok: true, key, url: `/api/receipt?key=${encodeURIComponent(key)}` }, { status: 201 });
};
