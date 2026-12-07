/* eslint-disable @typescript-eslint/no-require-imports -- jest.mock factories can't use imports */
// Shared mocks for UI tests. Repository/domain tests don't depend on these.

jest.mock('expo-crypto', () => ({ randomUUID: () => require('node:crypto').randomUUID() }));

jest.mock('expo-sqlite', () => ({
  useSQLiteContext: () => (globalThis as unknown as { __testDb: unknown }).__testDb,
  SQLiteProvider: ({ children }: { children: unknown }) => children,
}));

// Speech recognition: tests drive it by emitting events through __speech.emit(name, payload).
jest.mock('expo-speech-recognition', () => {
  const listeners: Record<string, ((e: unknown) => void)[]> = {};
  const emit = (name: string, e: unknown = {}) => (listeners[name] ?? []).forEach((f) => f(e));
  (globalThis as unknown as { __speech: unknown }).__speech = { emit };
  const { useEffect } = require('react');
  return {
    ExpoSpeechRecognitionModule: {
      requestPermissionsAsync: jest.fn(async () => ({ granted: true })),
      start: jest.fn(() => emit('start')),
      stop: jest.fn(() => emit('end')),
      abort: jest.fn(() => emit('end')),
    },
    useSpeechRecognitionEvent: (name: string, fn: (e: unknown) => void) => {
      useEffect(() => {
        (listeners[name] ??= []).push(fn);
        return () => {
          listeners[name] = (listeners[name] ?? []).filter((f) => f !== fn);
        };
      });
    },
  };
});

// Exercise figures stay still in tests (as with Reduce Motion on), so screens don't re-render 30 times a second.
jest.spyOn(require('react-native').AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);

jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);

jest.mock('expo-haptics', () => ({
  selectionAsync: () => Promise.resolve(),
  impactAsync: () => Promise.resolve(),
  notificationAsync: () => Promise.resolve(),
  ImpactFeedbackStyle: { Light: 'light' },
  NotificationFeedbackType: { Success: 'success' },
}));

jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  setNotificationChannelAsync: jest.fn(() => Promise.resolve(null)),
  getPermissionsAsync: jest.fn(() => Promise.resolve({ granted: false })),
  requestPermissionsAsync: jest.fn(() => Promise.resolve({ granted: false })),
  scheduleNotificationAsync: jest.fn(() => Promise.resolve('id')),
  cancelScheduledNotificationAsync: jest.fn(() => Promise.resolve()),
  getAllScheduledNotificationsAsync: jest.fn(() => Promise.resolve([])),
  AndroidImportance: { DEFAULT: 3, HIGH: 4 },
  SchedulableTriggerInputTypes: { DAILY: 'daily', WEEKLY: 'weekly', TIME_INTERVAL: 'timeInterval' },
}));

jest.mock('expo-router', () => {
  const React = require('react');
  const router = { push: jest.fn(), replace: jest.fn(), back: jest.fn(), dismiss: jest.fn(), canGoBack: jest.fn(() => true) };
  return {
    router,
    useRouter: () => router,
    useLocalSearchParams: () => (globalThis as unknown as { __params?: object }).__params ?? {},
    useFocusEffect: (cb: () => void | (() => void)) => React.useEffect(cb, [cb]),
    Redirect: () => null,
    DarkTheme: { colors: {}, dark: true, fonts: {} },
  };
});
