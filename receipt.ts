import type { Env } from '../_middleware';
import { isValidReceiptKey, signedCloudinaryUrl } from '../_cloudinary';

export const onRequestGet: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const key = new URL(request.url).searchParams.get('key') || '';
  if (!isValidReceiptKey(data.userId, key)) {
    return Response.json({ error: 'Forbidden' }, { status: 403 });
  }
  if (!env.CLOUDINARY_CLOUD_NAME) {
    return Response.json({ error: 'Cloudinary not configured' }, { status: 500 });
  }
  const url = await signedCloudinaryUrl(env, key);
  return Response.redirect(url, 302);
};
