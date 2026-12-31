import type { Env } from '../_middleware';
import { sha1Hex } from '../_cloudinary';

const ALLOWED_MIME = new Set(['image/jpeg', 'image/png', 'image/webp']);

export const onRequestPost: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const cloud = env.CLOUDINARY_CLOUD_NAME;
  const apiKey = env.CLOUDINARY_API_KEY;
  const apiSecret = env.CLOUDINARY_API_SECRET;
  if (!cloud || !apiKey || !apiSecret) {
    return Response.json({ error: 'Cloudinary env vars belum diisi di Cloudflare Pages.' }, { status: 500 });
  }

  const form = await request.formData();
  const file = form.get('file');
  if (!(file instanceof File)) {
    return Response.json({ error: 'File gambar struk tidak ditemukan.' }, { status: 400 });
  }
  if (!ALLOWED_MIME.has(file.type)) {
    return Response.json({ error: 'Hanya gambar JPG, PNG, atau WebP yang diizinkan.' }, { status: 400 });
  }
  if (file.size <= 0 || file.size > 5 * 1024 * 1024) {
    return Response.json({ error: 'Ukuran gambar harus di antara 1 byte hingga 5 MB.' }, { status: 400 });
  }

  const timestamp = String(Math.floor(Date.now() / 1000));
  const folder = `rupipoy/${data.userId}`;
  const publicId = crypto.randomUUID();
  const deliveryType = 'authenticated';
  const sigStr = `folder=${folder}&public_id=${publicId}&timestamp=${timestamp}&type=${deliveryType}${apiSecret}`;
  const signature = await sha1Hex(sigStr);

  const up = new FormData();
  up.append('file', file);
  up.append('api_key', apiKey);
  up.append('timestamp', timestamp);
  up.append('folder', folder);
  up.append('public_id', publicId);
  up.append('type', deliveryType);
  up.append('signature', signature);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, {
    method: 'POST',
    body: up
  });
  const json = await res.json<any>().catch(() => ({}));
  if (!res.ok || !json?.public_id) {
    console.error('Cloudinary upload failed:', json?.error?.message || res.status);
    return Response.json({ error: 'Upload struk gagal. Coba lagi.' }, { status: 502 });
  }

  return Response.json({
    ok: true,
    key: json.public_id,
    url: `/api/receipt?key=${encodeURIComponent(json.public_id)}`
  }, { status: 201 });
};
