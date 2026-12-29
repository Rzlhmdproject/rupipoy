import type { Env } from '../_middleware';

async function sha1Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hash = await crypto.subtle.digest('SHA-1', data);
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('');
}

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
  if (!file.type.startsWith('image/')) {
    return Response.json({ error: 'Hanya file gambar yang diizinkan.' }, { status: 400 });
  }
  if (file.size > 5 * 1024 * 1024) {
    return Response.json({ error: 'Ukuran gambar maksimal 5 MB.' }, { status: 400 });
  }

  const timestamp = String(Math.floor(Date.now() / 1000));
  const folder = `rupipoy/${data.userId}`;
  const publicId = crypto.randomUUID();
  const sigStr = `folder=${folder}&public_id=${publicId}&timestamp=${timestamp}${apiSecret}`;
  const signature = await sha1Hex(sigStr);

  const up = new FormData();
  up.append('file', file);
  up.append('api_key', apiKey);
  up.append('timestamp', timestamp);
  up.append('folder', folder);
  up.append('public_id', publicId);
  up.append('signature', signature);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, {
    method: 'POST',
    body: up
  });
  const json = await res.json<any>();
  if (!res.ok || !json?.public_id) {
    return Response.json({ error: json?.error?.message || 'Upload ke Cloudinary gagal.' }, { status: 502 });
  }

  return Response.json({
    ok: true,
    key: json.public_id,
    url: json.secure_url
  }, { status: 201 });
};
