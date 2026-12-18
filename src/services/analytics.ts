import Constants from 'expo-constants';
import { AppState, Platform } from 'react-native';
import type { AccountUser } from './auth/session';
import { DevPulse } from './devpulse';

/**
 * Product analytics, sent to our own DevPulse (sessions, a few named events, crashes).
 *
 * Off unless EXPO_PUBLIC_DEVPULSE_URL and EXPO_PUBLIC_DEVPULSE_KEY are set at build time.
 * The key is DevPulse's write-only ingest key for this app, safe to ship in the binary.
 * What is sent: the account id (never the e-mail or name), sign-in method, app language,
 * Pro status, app version, device model and OS, and event names. Never workout, body,
 * food or health data.
 */

const ENDPOINT = process.env.EXPO_PUBLIC_DEVPULSE_URL?.trim();
const KEY = process.env.EXPO_PUBLIC_DEVPULSE_KEY?.trim();

let client: DevPulse | null = null;

function deviceName(): string {
  const c = Platform.constants as { Brand?: string; Model?: string; Release?: string };
  if (Platform.OS === 'android') return `${c.Brand ?? ''} ${c.Model ?? ''} · Android ${c.Release ?? Platform.Version}`.trim();
  return `iPhone · iOS ${Platform.Version}`;
}

function start(): DevPulse | null {
  if (client || !ENDPOINT || !KEY) return client;
  client = new DevPulse({
    endpoint: ENDPOINT,
    key: KEY,
    platform: Platform.OS === 'ios' || Platform.OS === 'android' ? Platform.OS : 'web',
    appVersion: Constants.expoConfig?.version ?? '',
    device: deviceName(),
    captureErrors: false,
  });

  // A session starts at launch and each time the app comes back to the foreground.
  client.track('session_start');
  let last = AppState.currentState;
  AppState.addEventListener('change', (next) => {
    if (next === 'active' && last !== 'active') client?.track('session_start');
    if (next !== 'active') void client?.flush();
    last = next;
  });

  // Crashes: report uncaught JS errors, then hand over to React Native's own handler.
  const g = globalThis as { ErrorUtils?: { getGlobalHandler(): (e: unknown, fatal?: boolean) => void; setGlobalHandler(h: (e: unknown, fatal?: boolean) => void): void } };
  const eu = g.ErrorUtils;
  if (eu) {
    const previous = eu.getGlobalHandler();
    eu.setGlobalHandler((error, fatal) => {
      void client?.crash(error);
      previous(error, fatal);
    });
  }
  return client;
}

export const analytics = {
  enabled: !!ENDPOINT && !!KEY,
  init: () => void start(),
  /** Who is signed in. No e-mail or name is sent. */
  identify(user: AccountUser | null, extra: { language?: string; pro?: boolean } = {}) {
    const c = start();
    if (!c) return;
    if (!user) return c.reset();
    void c.identify(user.id, {
      auth_provider: user.provider,
      language: extra.language,
      ...(extra.pro !== undefined ? { premium: { active: extra.pro, source: 'store' as const } } : {}),
    });
  },
  track(name: string, properties: Record<string, unknown> = {}) {
    start()?.track(name, properties);
  },
  error(message: string, data: Record<string, unknown> = {}) {
    start()?.log('error', message, { data });
  },
  /** The account was deleted: DevPulse erases what it holds about the user. */
  accountDeleted() {
    void start()?.deleteUser('', '');
  },
};
