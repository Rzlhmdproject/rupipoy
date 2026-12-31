import type { Env } from './_middleware';

const UUID_RE = '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}';

export function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function isValidReceiptKey(userId: string, key: unknown): key is string {
  if (typeof key !== 'string' || !userId) return false;
  if (key.includes('..') || key.includes('%') || key.includes('?') || key.includes('#') || key.includes('&')) return false;
  const re = new RegExp(`^rupipoy/${escapeRegex(userId)}/${UUID_RE}$`, 'i');
  return re.test(key);
}

export async function sha1Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hash = await crypto.subtle.digest('SHA-1', data);
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function deleteCloudinaryImage(env: Env, userId: string, publicId: string) {
  if (!isValidReceiptKey(userId, publicId)) return;
  if (!env.CLOUDINARY_CLOUD_NAME || !env.CLOUDINARY_API_KEY || !env.CLOUDINARY_API_SECRET) return;
  const timestamp = String(Math.floor(Date.now() / 1000));
  const sig = await sha1Hex(`public_id=${publicId}&timestamp=${timestamp}${env.CLOUDINARY_API_SECRET}`);
  const form = new FormData();
  form.append('public_id', publicId);
  form.append('api_key', env.CLOUDINARY_API_KEY);
  form.append('timestamp', timestamp);
  form.append('signature', sig);
  await fetch(`https://api.cloudinary.com/v1_1/${env.CLOUDINARY_CLOUD_NAME}/image/destroy`, {
    method: 'POST',
    body: form
  }).catch(() => {});
}

export const isFiniteInt = (v: unknown): v is number =>
  typeof v === 'number' && Number.isFinite(v) && Math.abs(v) <= 9_000_000_000_000_000;
