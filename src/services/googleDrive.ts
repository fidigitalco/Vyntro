import * as AuthSession from 'expo-auth-session';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { AppError } from '../i18n';

/**
 * Google Drive for backups, straight from the device (our server is not involved).
 *
 * Scope `drive.file`: Vyntro can only see and change the files it created itself
 * (the "FitFour" folder), never the rest of the user's Drive.
 *
 * Needs an iOS OAuth client in Google Cloud (EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID); app.config.js
 * registers its reversed id as a URL scheme for the redirect. Without it the feature stays hidden.
 */
const CLIENT_ID = Platform.OS === 'ios' ? process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID?.trim() || null : null;

const DISCOVERY = {
  authorizationEndpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
  tokenEndpoint: 'https://oauth2.googleapis.com/token',
  revocationEndpoint: 'https://oauth2.googleapis.com/revoke',
};
const SCOPES = ['openid', 'email', 'https://www.googleapis.com/auth/drive.file'];
const API = 'https://www.googleapis.com/drive/v3';
const UPLOAD = 'https://www.googleapis.com/upload/drive/v3';
const FOLDER_NAME = 'FitFour';
const FOLDER_MIME = 'application/vnd.google-apps.folder';
const STORE_KEY = 'vyntro.gdrive.v1';

interface Stored {
  refreshToken: string;
  email: string | null;
  folderId: string | null;
}

export interface DriveFile {
  id: string;
  name: string;
}

/** Thrown when the user closes the Google sheet; callers stay silent. */
export class DriveCanceled extends Error {
  constructor() {
    super('canceled');
    this.name = 'DriveCanceled';
  }
}

/** iOS client id → its reversed form, the URL scheme Google redirects to. */
export const reversedClientId = (id: string) => id.split('.').reverse().join('.');

let cache: { token: string; expiresAt: number } | null = null;

async function load(): Promise<Stored | null> {
  const raw = await SecureStore.getItemAsync(STORE_KEY).catch(() => null);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Stored;
  } catch {
    return null;
  }
}

async function store(s: Stored | null): Promise<void> {
  if (s) await SecureStore.setItemAsync(STORE_KEY, JSON.stringify(s));
  else await SecureStore.deleteItemAsync(STORE_KEY).catch(() => {});
}

async function accessToken(): Promise<string> {
  if (cache && cache.expiresAt - Date.now() > 60_000) return cache.token;
  const s = await load();
  if (!s || !CLIENT_ID) throw new AppError('errors.gdriveReconnect');
  let res: AuthSession.TokenResponse;
  try {
    res = await AuthSession.refreshAsync({ clientId: CLIENT_ID, refreshToken: s.refreshToken }, DISCOVERY);
  } catch (e) {
    // invalid_grant: access was removed in the Google account. Anything else is likely the network.
    if ((e as { code?: string }).code === 'invalid_grant') {
      await store(null);
      throw new AppError('errors.gdriveReconnect');
    }
    throw new AppError('errors.network');
  }
  cache = { token: res.accessToken, expiresAt: Date.now() + (res.expiresIn ?? 3600) * 1000 };
  return res.accessToken;
}

async function drive(url: string, init: RequestInit = {}): Promise<Response> {
  const token = await accessToken();
  let res: Response;
  try {
    res = await fetch(url, { ...init, headers: { ...(init.headers as Record<string, string>), Authorization: `Bearer ${token}` } });
  } catch {
    throw new AppError('errors.network');
  }
  if (res.status === 401) {
    cache = null;
    throw new AppError('errors.gdriveReconnect');
  }
  if (!res.ok) throw new AppError('errors.gdriveFailed');
  return res;
}

const q = (s: string) => encodeURIComponent(s);

async function folderId(): Promise<string> {
  const s = await load();
  if (!s) throw new AppError('errors.gdriveReconnect');
  if (s.folderId) {
    // Still there (not deleted or trashed)?
    const r = await drive(`${API}/files/${s.folderId}?fields=id,trashed`).catch(() => null);
    const f = r ? ((await r.json()) as { trashed?: boolean }) : null;
    if (f && !f.trashed) return s.folderId;
  }
  const found = await drive(`${API}/files?q=${q(`name='${FOLDER_NAME}' and mimeType='${FOLDER_MIME}' and trashed=false`)}&fields=files(id)&spaces=drive`);
  let id = ((await found.json()) as { files: { id: string }[] }).files[0]?.id;
  if (!id) {
    const created = await drive(`${API}/files?fields=id`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: FOLDER_NAME, mimeType: FOLDER_MIME }),
    });
    id = ((await created.json()) as { id: string }).id;
  }
  await store({ ...s, folderId: id });
  return id;
}

async function listBackups(folder: string, prefix: string): Promise<DriveFile[]> {
  const r = await drive(
    `${API}/files?q=${q(`'${folder}' in parents and name contains '${prefix}' and trashed=false`)}&orderBy=name desc&pageSize=100&fields=files(id,name)`,
  );
  // Backups are CSV now; older ones were JSON. Newest date first, and on the same day the CSV wins.
  const rank = (n: string) => n.replace(/\.json$/, '.a');
  return ((await r.json()) as { files: DriveFile[] }).files
    .filter((f) => f.name.startsWith(prefix) && (f.name.endsWith('.csv') || f.name.endsWith('.json')))
    .sort((a, b) => (rank(a.name) < rank(b.name) ? 1 : rank(a.name) > rank(b.name) ? -1 : 0));
}

export const googleDrive = {
  /** True when this build has a Google OAuth client for this platform. */
  configured: CLIENT_ID !== null,

  /** The connected Google account's email, or null when not connected. */
  async connectedEmail(): Promise<string | null> {
    const s = await load();
    return s ? (s.email ?? '') : null;
  },

  async isConnected(): Promise<boolean> {
    return (await load()) !== null;
  },

  /** Opens Google's consent sheet and keeps a refresh token in the Keychain. */
  async connect(): Promise<string | null> {
    if (!CLIENT_ID) throw new AppError('errors.gdriveFailed');
    const redirectUri = `${reversedClientId(CLIENT_ID)}:/oauth2redirect`;
    const request = new AuthSession.AuthRequest({
      clientId: CLIENT_ID,
      redirectUri,
      scopes: SCOPES,
      usePKCE: true,
      responseType: AuthSession.ResponseType.Code,
      // A refresh token lets backups run later without asking again.
      prompt: AuthSession.Prompt.Consent,
      extraParams: { access_type: 'offline' },
    });
    const result = await request.promptAsync(DISCOVERY);
    if (result.type !== 'success') throw new DriveCanceled();
    let tokens: AuthSession.TokenResponse;
    try {
      tokens = await AuthSession.exchangeCodeAsync(
        { clientId: CLIENT_ID, code: result.params.code, redirectUri, extraParams: { code_verifier: request.codeVerifier ?? '' } },
        DISCOVERY,
      );
    } catch {
      throw new AppError('errors.gdriveFailed');
    }
    if (!tokens.refreshToken) throw new AppError('errors.gdriveFailed');
    cache = { token: tokens.accessToken, expiresAt: Date.now() + (tokens.expiresIn ?? 3600) * 1000 };
    let email: string | null = null;
    try {
      const me = await fetch('https://openidconnect.googleapis.com/v1/userinfo', { headers: { Authorization: `Bearer ${tokens.accessToken}` } });
      email = ((await me.json()) as { email?: string }).email ?? null;
    } catch {
      // The email is only shown in the UI.
    }
    await store({ refreshToken: tokens.refreshToken, email, folderId: null });
    return email;
  },

  /** Forgets the account here and revokes Vyntro's access in Google. Files already in Drive stay. */
  async disconnect(): Promise<void> {
    const s = await load();
    cache = null;
    await store(null);
    if (s) await AuthSession.revokeAsync({ token: s.refreshToken }, DISCOVERY).catch(() => false);
  },

  /** Creates or replaces `name` in the Vyntro folder, then keeps only the newest `keep` backups. */
  async upload(name: string, contents: string, prefix: string, keep: number): Promise<void> {
    const folder = await folderId();
    const existing = (await listBackups(folder, prefix)).find((f) => f.name === name);
    if (existing) {
      await drive(`${UPLOAD}/files/${existing.id}?uploadType=media`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'text/csv; charset=UTF-8' },
        body: contents,
      });
    } else {
      const boundary = `vyntro${Date.now()}`;
      const body =
        `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n` +
        JSON.stringify({ name, parents: [folder], mimeType: 'text/csv' }) +
        `\r\n--${boundary}\r\nContent-Type: text/csv; charset=UTF-8\r\n\r\n${contents}\r\n--${boundary}--`;
      await drive(`${UPLOAD}/files?uploadType=multipart&fields=id`, {
        method: 'POST',
        headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
        body,
      });
    }
    const all = await listBackups(folder, prefix);
    for (const old of all.slice(Math.max(keep, 1))) {
      await drive(`${API}/files/${old.id}`, { method: 'DELETE' }).catch(() => {});
    }
  },

  /** The newest backup's text, or null when there is none. */
  async downloadLatest(prefix: string): Promise<string | null> {
    const latest = (await listBackups(await folderId(), prefix))[0];
    if (!latest) return null;
    const r = await drive(`${API}/files/${latest.id}?alt=media`);
    return r.text();
  },
};
