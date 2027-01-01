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

export async function sha1Base64Url8(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hash = await crypto.subtle.digest('SHA-1', data);
  let bin = '';
  for (const b of new Uint8Array(hash)) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '').slice(0, 8);
}

export async function signedCloudinaryUrl(env: Env, publicId: string): Promise<string> {
  const cloud = env.CLOUDINARY_CLOUD_NAME || '';
  const secret = env.CLOUDINARY_API_SECRET || '';
  const toSign = `q_auto,f_auto/${publicId}`;
  if (!secret) {
    return `https://res.cloudinary.com/${cloud}/image/upload/${toSign}`;
  }
  const sig = await sha1Base64Url8(toSign + secret);
  return `https://res.cloudinary.com/${cloud}/image/authenticated/s--${sig}--/${toSign}`;
}

export async function deleteCloudinaryImage(env: Env, userId: string, publicId: string) {
  if (!isValidReceiptKey(userId, publicId)) return;
  if (!env.CLOUDINARY_CLOUD_NAME || !env.CLOUDINARY_API_KEY || !env.CLOUDINARY_API_SECRET) return;
  const timestamp = String(Math.floor(Date.now() / 1000));
  for (const type of ['authenticated', 'upload']) {
    const sig = await sha1Hex(`public_id=${publicId}&timestamp=${timestamp}&type=${type}${env.CLOUDINARY_API_SECRET}`);
    const form = new FormData();
    form.append('public_id', publicId);
    form.append('type', type);
    form.append('api_key', env.CLOUDINARY_API_KEY);
    form.append('timestamp', timestamp);
    form.append('signature', sig);
    await fetch(`https://api.cloudinary.com/v1_1/${env.CLOUDINARY_CLOUD_NAME}/image/destroy`, {
      method: 'POST',
      body: form
    }).catch(() => {});
  }
}

export const isFiniteInt = (v: unknown): v is number =>
  typeof v === 'number' && Number.isFinite(v) && Math.abs(v) <= 9_000_000_000_000_000;
