import { create } from 'zustand';
import type { Db } from '../db/types';
import { settingsRepository } from '../repositories/settingsRepository';
import { authService, type AccountUser } from '../services/auth/authService';
import { purchases } from '../services/purchases';
import { analytics } from '../services/analytics';
import { currentLang } from '../i18n';

export const INTRO_SEEN_KEY = 'intro_seen';
export const ACCOUNT_OWNER_KEY = 'account_owner_id';

interface AuthState {
  /**
   * 'unavailable' when no server is configured (EXPO_PUBLIC_API_URL, development only):
   * the sign-in gate is skipped so the app can still be built and tested.
   */
  status: 'unavailable' | 'loading' | 'signedOut' | 'signedIn';
  user: AccountUser | null;
  /** The intro tour runs once before the first sign-in. */
  introSeen: boolean;
  init(db: Db): Promise<void>;
  markIntroSeen(db: Db): Promise<void>;
}

let unsubscribe: (() => void) | null = null;

export const useAuthStore = create<AuthState>((set) => ({
  status: authService.available ? 'loading' : 'unavailable',
  user: null,
  introSeen: false,
  async init(db) {
    const introSeen = await settingsRepository.get<boolean>(db, INTRO_SEEN_KEY, false).catch(() => false);
    if (!authService.available) return set({ status: 'unavailable', user: null, introSeen });
    unsubscribe?.();
    unsubscribe = authService.onChange((user) => {
      set({ user, status: user ? 'signedIn' : 'signedOut' });
      purchases.identify(user?.id ?? null).catch(() => {});
      analytics.identify(user, { language: currentLang() });
    });
    const user = await authService.currentUser().catch(() => null);
    set({ user, status: user ? 'signedIn' : 'signedOut', introSeen });
    purchases.identify(user?.id ?? null).catch(() => {});
    analytics.identify(user, { language: currentLang() });
  },
  async markIntroSeen(db) {
    await settingsRepository.set(db, INTRO_SEEN_KEY, true).catch(() => {});
    set({ introSeen: true });
  },
}));

export type OwnerCheck = 'ok' | 'otherAccount';

/**
 * Device data belongs to one account. The first account that signs in adopts
 * the data on this device; a different account must clear it first.
 */
export async function checkDeviceOwner(db: Db, userId: string): Promise<OwnerCheck> {
  const owner = await settingsRepository.get<string | null>(db, ACCOUNT_OWNER_KEY, null);
  if (!owner) {
    await settingsRepository.set(db, ACCOUNT_OWNER_KEY, userId);
    return 'ok';
  }
  return owner === userId ? 'ok' : 'otherAccount';
}
