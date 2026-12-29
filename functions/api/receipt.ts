import type { Env } from '../_middleware';

export const onRequestGet: PagesFunction<Env, any, { userId: string }> = async ({ env, data, request }) => {
  const key = new URL(request.url).searchParams.get('key') || '';
  if (!key.startsWith(`rupipoy/${data.userId}/`)) {
    return new Response('Forbidden', { status: 403 });
  }
  if (!env.CLOUDINARY_CLOUD_NAME) {
    return new Response('Cloudinary not configured', { status: 500 });
  }
  // Redirect ke URL gambar terkompresi Cloudinary
  const url = `https://res.cloudinary.com/${env.CLOUDINARY_CLOUD_NAME}/image/upload/q_auto,f_auto/${key}`;
  return Response.redirect(url, 302);
};
