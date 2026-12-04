import Storage from 'expo-sqlite/kv-store';
import { API_URL } from '../api/config';

export type AuthProvider = 'apple' | 'google' | 'email';

export interface AccountUser {
  id: string;
  email: string | null;
  provider: AuthProvider;
  name: string | null;
}

/** A session as the server returns it (see backend/app/accounts.py). */
export interface ServerSession {
  access_token: string;
  refresh_token: string;
  /** Epoch seconds. */
  expires_at: number;
  user: { id: string; email: string | null; provider: string; name: string | null };
}

export interface StoredSession {
  accessToken: string;
  refreshToken: string;
  /** Epoch seconds. */
  expiresAt: number;
  user: AccountUser;
}

const KEY = 'vyntro.session.v1';

export function fromServer(s: ServerSession): StoredSession {
  const p = s.user.provider;
  const provider: AuthProvider = p === 'apple' || p === 'google' ? p : 'email';
  return {
    accessToken: s.access_token,
    refreshToken: s.refresh_token,
    expiresAt: s.expires_at,
    user: { id: s.user.id, email: s.user.email ?? null, provider, name: s.user.name?.trim() || null },
  };
}

let current: StoredSession | null = null;
let loading: Promise<void> | null = null;
const listeners = new Set<(user: AccountUser | null) => void>();

/** The session is kept in expo-sqlite's key-value store (app-private storage). */
function ensureLoaded(): Promise<void> {
  loading ??= Storage.getItem(KEY)
    .then((raw) => {
      current = raw ? (JSON.parse(raw) as StoredSession) : null;
    })
    .catch(() => {
      current = null;
    });
  return loading;
}

export async function getSession(): Promise<StoredSession | null> {
  await ensureLoaded();
  return current;
}

export async function setSession(s: StoredSession | null): Promise<void> {
  await ensureLoaded();
  current = s;
  try {
    if (s) await Storage.setItem(KEY, JSON.stringify(s));
    else await Storage.removeItem(KEY);
  } finally {
    listeners.forEach((l) => l(s?.user ?? null));
  }
}

export function onSessionChange(cb: (user: AccountUser | null) => void): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

let refreshing: Promise<StoredSession | null> | null = null;

/**
 * Exchanges the refresh token for a new session. Concurrent callers share one
 * request: the server rotates refresh tokens, so two parallel refreshes would
 * look like a stolen token.
 */
export function refreshSession(): Promise<StoredSession | null> {
  refreshing ??= doRefresh().finally(() => {
    refreshing = null;
  });
  return refreshing;
}

async function doRefresh(): Promise<StoredSession | null> {
  const s = await getSession();
  if (!s || !API_URL) return null;
  let res: Response;
  try {
    res = await fetch(`${API_URL}/v1/auth/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ grant_type: 'refresh_token', refresh_token: s.refreshToken }),
    });
  } catch {
    // Offline: keep the session; the request that needed it fails on its own.
    return s;
  }
  if (res.status === 400 || res.status === 401) {
    await setSession(null);
    return null;
  }
  if (!res.ok) return s;
  const next = fromServer((await res.json()) as ServerSession);
  await setSession(next);
  return next;
}

/** A valid access token (refreshed when it expires within a minute), or null when signed out. */
export async function getAccessToken(): Promise<string | null> {
  const s = await getSession();
  if (!s) return null;
  if (s.expiresAt * 1000 - Date.now() > 60_000) return s.accessToken;
  return (await refreshSession())?.accessToken ?? null;
}
