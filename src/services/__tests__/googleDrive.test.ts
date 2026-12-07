const mockStore: Record<string, string> = {};
jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(async (k: string) => mockStore[k] ?? null),
  setItemAsync: jest.fn(async (k: string, v: string) => {
    mockStore[k] = v;
  }),
  deleteItemAsync: jest.fn(async (k: string) => {
    delete mockStore[k];
  }),
}));
jest.mock('expo-auth-session', () => ({
  refreshAsync: jest.fn(async () => ({ accessToken: 'tok', expiresIn: 3600 })),
  revokeAsync: jest.fn(async () => true),
}));

// eslint-disable-next-line @typescript-eslint/no-require-imports
(require('react-native') as typeof import('react-native')).Platform.OS = 'ios';
process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID = '123-abc.apps.googleusercontent.com';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { googleDrive, reversedClientId } = require('../googleDrive') as typeof import('../googleDrive');

type Call = { url: string; method: string };
const json = (body: unknown) => ({ ok: true, status: 200, json: async () => body, text: async () => JSON.stringify(body) });

describe('Google Drive backup', () => {
  let calls: Call[];
  let files: { id: string; name: string }[];

  beforeEach(() => {
    mockStore['vyntro.gdrive.v1'] = JSON.stringify({ refreshToken: 'r', email: 'a@b.c', folderId: null });
    calls = [];
    files = Array.from({ length: 10 }, (_, i) => ({ id: `f${i}`, name: `vyntro-backup-2026-11-${String(30 - i).padStart(2, '0')}.json` }));
    globalThis.fetch = jest.fn(async (url: string, init?: RequestInit) => {
      const method = init?.method ?? 'GET';
      calls.push({ url, method });
      if (url.includes("mimeType%3D'application%2Fvnd.google-apps.folder'")) return json({ files: [{ id: 'folder1' }] });
      if (url.includes('in%20parents')) return json({ files: [...files].sort((a, b) => b.name.localeCompare(a.name)) });
      if (method === 'POST') {
        files.push({ id: 'new', name: 'vyntro-backup-2026-12-04.json' });
        return json({ id: 'new' });
      }
      if (method === 'DELETE') {
        files = files.filter((f) => !url.endsWith(`/files/${f.id}`));
        return json({});
      }
      return json({ text: 'latest' });
    }) as unknown as typeof fetch;
  });

  it('reverses the client id into the redirect scheme', () => {
    expect(reversedClientId('123-abc.apps.googleusercontent.com')).toBe('com.googleusercontent.apps.123-abc');
  });

  it('is configured and connected when a refresh token is stored', async () => {
    expect(googleDrive.configured).toBe(true);
    expect(await googleDrive.connectedEmail()).toBe('a@b.c');
  });

  it('uploads a new file and keeps only the newest backups', async () => {
    await googleDrive.upload('vyntro-backup-2026-12-04.json', '{}', 'vyntro-backup-', 10);
    expect(calls.some((c) => c.method === 'POST' && c.url.includes('uploadType=multipart'))).toBe(true);
    expect(calls.filter((c) => c.method === 'DELETE')).toHaveLength(1);
    expect(files).toHaveLength(10);
    expect(files.some((f) => f.id === 'f9')).toBe(false);
  });

  it('replaces the same day’s file instead of adding another', async () => {
    await googleDrive.upload('vyntro-backup-2026-11-30.json', '{}', 'vyntro-backup-', 10);
    expect(calls.some((c) => c.method === 'PATCH' && c.url.includes('/files/f0?uploadType=media'))).toBe(true);
    expect(calls.some((c) => c.method === 'POST')).toBe(false);
  });

  it('reads the newest backup, CSV or older JSON; on the same day the CSV wins', async () => {
    files.push({ id: 'csv30', name: 'vyntro-backup-2026-11-30.csv' });
    await googleDrive.downloadLatest('vyntro-backup-');
    expect(calls.some((c) => c.method === 'GET' && c.url.includes('/files/csv30'))).toBe(true);
    expect(calls.some((c) => c.url.includes('/files/f0?'))).toBe(false);
  });

  it('counts JSON and CSV backups together when keeping the newest', async () => {
    files.push({ id: 'csv01', name: 'vyntro-backup-2026-12-01.csv' });
    await googleDrive.upload('vyntro-backup-2026-12-01.csv', 'x', 'vyntro-backup-', 10);
    expect(files.filter((f) => f.id !== 'new')).toHaveLength(10);
    expect(files.some((f) => f.id === 'f9')).toBe(false);
  });

  it('forgets the account on disconnect', async () => {
    await googleDrive.disconnect();
    expect(await googleDrive.isConnected()).toBe(false);
  });
});
