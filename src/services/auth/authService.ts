import * as AppleAuthentication from 'expo-apple-authentication';
import { analytics } from '../analytics';
import { makeRedirectUri } from 'expo-auth-session';
import * as Crypto from 'expo-crypto';
import * as WebBrowser from 'expo-web-browser';
import { Platform } from 'react-native';
import { AppError, currentLang } from '../../i18n';
import { API_URL } from '../api/config';
import {
  fromServer,
  getAccessToken,
  getSession,
  onSessionChange,
  setSession,
  type AccountUser,
  type AuthProvider,
  type ServerSession,
} from './session';

export type { AccountUser, AuthProvider };

export type SignUpResult = { status: 'signedIn' } | { status: 'confirmEmail' };

/** Which sign-in methods the server has set up. */
export interface Providers {
  email: boolean;
  apple: boolean;
  appleWeb: boolean;
  google: boolean;
}

/** Thrown when the user closes a sign-in sheet; callers stay silent. */
export class AuthCanceled extends Error {
  constructor() {
    super('canceled');
    this.name = 'AuthCanceled';
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_PASSWORD = 8;

export function validateEmail(email: string): AppError | null {
  return EMAIL_RE.test(email.trim()) ? null : new AppError('errors.emailInvalid');
}
export function validatePassword(pw: string): AppError | null {
  return pw.length >= MIN_PASSWORD ? null : new AppError('errors.passwordShort', { min: MIN_PASSWORD });
}

/** Maps the server's error codes (backend/app/routers/auth.py) to translated app errors. */
export function mapServerError(status: number, code: string | undefined): AppError {
  switch (code) {
    case 'invalid_credentials':
      return new AppError('errors.wrongCredentials');
    case 'user_already_exists':
      return new AppError('errors.emailTaken');
    case 'email_not_confirmed':
      return new AppError('errors.emailNotConfirmed');
    case 'weak_password':
      return new AppError('errors.passwordShort', { min: MIN_PASSWORD });
    case 'email_invalid':
      return new AppError('errors.emailInvalid');
  }
  if (status === 429) return new AppError('errors.tooManyAttempts');
  return new AppError('errors.signInFailed');
}

async function request<T>(path: string, init: { method?: 'GET' | 'POST' | 'DELETE'; body?: unknown; auth?: boolean } = {}): Promise<T> {
  if (!API_URL) throw new AppError('errors.accountsUnavailable');
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (init.auth) {
    const token = await getAccessToken();
    if (!token) throw new AppError('errors.signInFailed');
    headers.Authorization = `Bearer ${token}`;
  }
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method: init.method ?? 'POST',
      headers,
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
    });
  } catch {
    throw new AppError('errors.network');
  }
  const data = (await res.json().catch(() => ({}))) as { code?: string };
  if (!res.ok) throw mapServerError(res.status, data.code);
  return data as T;
}

/** Parses tokens or an auth code from a redirect URL (query or fragment). */
export function paramsFromUrl(url: string): Record<string, string> {
  const out: Record<string, string> = {};
  const parts = [url.split('?')[1]?.split('#')[0], url.split('#')[1]].filter(Boolean) as string[];
  for (const part of parts) {
    for (const pair of part.split('&')) {
      const [k, v = ''] = pair.split('=');
      if (k) out[decodeURIComponent(k)] = decodeURIComponent(v.replace(/\+/g, ' '));
    }
  }
  return out;
}

/** RFC 7636 S256: base64url(sha256(verifier)) without padding. */
export function toBase64Url(b64: string): string {
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

const query = (params: Record<string, string>) =>
  Object.entries(params)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&');

let providersCache: Promise<Providers> | null = null;

export const authService = {
  get available() {
    return API_URL !== null;
  },

  /** Sign-in methods the server offers. Falls back to all on a network error, so buttons don't vanish offline. */
  providers(): Promise<Providers> {
    const all: Providers = { email: true, apple: true, appleWeb: true, google: true };
    if (!API_URL) return Promise.resolve({ email: false, apple: false, appleWeb: false, google: false });
    providersCache ??= request<Providers>('/v1/auth/providers', { method: 'GET' }).catch(() => {
      providersCache = null;
      return all;
    });
    return providersCache;
  },

  async appleAvailable(): Promise<boolean> {
    if (Platform.OS !== 'ios' || !API_URL) return false;
    if (!(await this.providers()).apple) return false;
    return AppleAuthentication.isAvailableAsync().catch(() => false);
  },

  async currentUser(): Promise<AccountUser | null> {
    if (!API_URL) return null;
    return (await getSession())?.user ?? null;
  },

  onChange(cb: (user: AccountUser | null) => void): () => void {
    if (!API_URL) return () => {};
    return onSessionChange(cb);
  },

  /** Native Sign in with Apple (iOS). Returns the name Apple shares on first sign-in. */
  async signInWithApple(): Promise<{ givenName: string | null }> {
    if (!API_URL) throw new AppError('errors.accountsUnavailable');
    const rawNonce = Crypto.randomUUID();
    const hashedNonce = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, rawNonce);
    let credential: AppleAuthentication.AppleAuthenticationCredential;
    try {
      credential = await AppleAuthentication.signInAsync({
        requestedScopes: [AppleAuthentication.AppleAuthenticationScope.FULL_NAME, AppleAuthentication.AppleAuthenticationScope.EMAIL],
        nonce: hashedNonce,
      });
    } catch (e) {
      if ((e as { code?: string }).code === 'ERR_REQUEST_CANCELED') throw new AuthCanceled();
      throw new AppError('errors.signInFailed');
    }
    if (!credential.identityToken) throw new AppError('errors.signInFailed');
    const given = credential.fullName?.givenName ?? null;
    // Apple shares the name only on the very first sign-in; the server keeps it on the account.
    const s = await request<ServerSession>('/v1/auth/apple', {
      body: {
        identity_token: credential.identityToken,
        nonce: rawNonce,
        // Lets the server revoke the Apple token when the account is deleted.
        authorization_code: credential.authorizationCode ?? null,
        given_name: given,
        family_name: credential.fullName?.familyName ?? null,
      },
    });
    await setSession(fromServer(s));
    return { givenName: given };
  },

  /** Google (and Apple on Android) through the system browser, with PKCE. */
  async signInWithOAuth(provider: 'google' | 'apple'): Promise<void> {
    if (!API_URL) throw new AppError('errors.accountsUnavailable');
    const verifier = `${Crypto.randomUUID()}${Crypto.randomUUID()}`.replace(/-/g, '');
    const challenge = toBase64Url(
      await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, verifier, { encoding: Crypto.CryptoEncoding.BASE64 }),
    );
    const redirectTo = makeRedirectUri({ path: 'auth-callback' });
    const url = `${API_URL}/v1/auth/${provider}/start?${query({ redirect_uri: redirectTo, code_challenge: challenge, code_challenge_method: 'S256' })}`;
    const res = await WebBrowser.openAuthSessionAsync(url, redirectTo);
    if (res.type !== 'success') throw new AuthCanceled();
    const p = paramsFromUrl(res.url);
    if (p.error === 'access_denied' || p.error === 'user_cancelled_authorize') throw new AuthCanceled();
    if (p.error || !p.code) throw new AppError('errors.signInFailed');
    const s = await request<ServerSession>('/v1/auth/token', {
      body: { grant_type: 'authorization_code', code: p.code, code_verifier: verifier },
    });
    await setSession(fromServer(s));
  },

  async signUpWithEmail(email: string, password: string, name: string | null): Promise<SignUpResult> {
    const err = validateEmail(email) ?? validatePassword(password);
    if (err) throw err;
    const res = await request<{ status: 'signedIn' | 'confirmEmail'; session?: ServerSession }>('/v1/auth/signup', {
      body: { email: email.trim(), password, name: name?.trim() || null, lang: currentLang() },
    });
    if (res.status === 'signedIn' && res.session) {
      await setSession(fromServer(res.session));
      return { status: 'signedIn' };
    }
    return { status: 'confirmEmail' };
  },

  async signInWithEmail(email: string, password: string): Promise<void> {
    const err = validateEmail(email);
    if (err) throw err;
    if (!password) throw new AppError('errors.passwordShort', { min: MIN_PASSWORD });
    const s = await request<ServerSession>('/v1/auth/login', { body: { email: email.trim(), password } });
    await setSession(fromServer(s));
  },

  /** Sends a reset link. The new password is chosen on a web page the link opens. */
  async resetPassword(email: string): Promise<void> {
    const err = validateEmail(email);
    if (err) throw err;
    await request('/v1/auth/password/forgot', { body: { email: email.trim(), lang: currentLang() } });
  },

  async signOut(): Promise<void> {
    const s = await getSession();
    await setSession(null);
    if (s && API_URL) {
      // Best effort: the refresh token also expires on its own.
      await request('/v1/auth/logout', { body: { refresh_token: s.refreshToken } }).catch(() => {});
    }
  },

  /**
   * Deletes the account on the server (required by the App Store when sign-up
   * is offered), including revoking Sign in with Apple. Local device data is untouched.
   */
  async deleteAccount(): Promise<void> {
    try {
      await request('/v1/me', { method: 'DELETE', auth: true });
    } catch (e) {
      if (e instanceof AppError && e.key === 'errors.network') throw e;
      throw new AppError('errors.deleteAccountFailed');
    }
    analytics.accountDeleted();
    await setSession(null);
  },
};
