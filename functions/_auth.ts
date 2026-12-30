import { createClerkClient } from '@clerk/backend';
import type { Env } from './_middleware';

export const ADMIN_EMAIL = 'rizalhamdi2418@gmail.com';

export async function getClerkEmail(env: Env, userId: string): Promise<string> {
  try {
    const client = createClerkClient({ secretKey: env.CLERK_SECRET_KEY });
    const user = await client.users.getUser(userId);
    const primary = user.emailAddresses.find(e => e.id === user.primaryEmailAddressId) || user.emailAddresses[0];
    return (primary?.emailAddress || '').trim().toLowerCase();
  } catch {
    return '';
  }
}

export const isAdminEmail = (email: string) => email.trim().toLowerCase() === ADMIN_EMAIL;
