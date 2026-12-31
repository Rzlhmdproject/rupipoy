import { createClerkClient } from '@clerk/backend';
import type { Env } from './_middleware';

export const ADMIN_EMAIL = 'rizalhamdi2418@gmail.com';

export async function getVerifiedClerkEmail(env: Env, userId: string): Promise<string> {
  try {
    const client = createClerkClient({ secretKey: env.CLERK_SECRET_KEY });
    const user = await client.users.getUser(userId);
    const primary = user.emailAddresses.find(e => e.id === user.primaryEmailAddressId) || user.emailAddresses[0];
    if (!primary || primary.verification?.status !== 'verified') return '';
    return (primary.emailAddress || '').trim().toLowerCase();
  } catch {
    return '';
  }
}

export const isAdminIdentity = (env: Env, userId: string, verifiedEmail: string): boolean => {
  if (env.ADMIN_USER_ID && userId === env.ADMIN_USER_ID) return true;
  return Boolean(verifiedEmail) && verifiedEmail.trim().toLowerCase() === ADMIN_EMAIL;
};
