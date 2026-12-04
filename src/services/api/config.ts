/**
 * Base URL of the Vyntro server (EXPO_PUBLIC_API_URL), or null when it isn't
 * set. Without it the app works fully offline: accounts, AI, referrals and the
 * shop stay hidden.
 */
export const API_URL: string | null = process.env.EXPO_PUBLIC_API_URL?.trim().replace(/\/+$/, '') || null;
