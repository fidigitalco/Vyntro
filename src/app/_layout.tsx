import { useAuthStore } from '../state/authStore';
import { router, Stack, ThemeProvider, type ErrorBoundaryProps } from 'expo-router';
import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { Suspense, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, AppState, View } from 'react-native';
import { AppText, Button, Screen } from '../components/ui';
import { DATABASE_NAME } from '../db/config';
import { migrate } from '../db/migrations';
import { useT } from '../i18n';
import { loadLanguage } from '../services/language';
import { analytics } from '../services/analytics';
import { configureNotifications } from '../services/notifications';
import { importWeights } from '../services/healthSync';
import { refreshReminders } from '../services/reminders';
import { googleBackup } from '../services/googleBackup';
import { icloudBackup } from '../services/icloudBackup';
import { usePrefsStore } from '../state/prefsStore';
import { useProfileStore } from '../state/profileStore';
import { useProStore } from '../state/proStore';
import { colors, navigationTheme, spacing } from '../theme';


function Loading() {
  const t = useT();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator color={colors.primary} accessibilityLabel={t('common.status.loading')} />
    </View>
  );
}

/** Loads the local profile once the database is migrated, then renders the app. */
function Bootstrap() {
  const db = useSQLiteContext();
  const t = useT();
  const { status, error, load } = useProfileStore();
  const initPro = useProStore((s) => s.init);
  const [langReady, setLangReady] = useState(false);
  const authStatus = useAuthStore((s) => s.status);
  const previousAuth = useRef(authStatus);

  // Signing out (or deleting the account) returns to the sign-in gate. Data stays.
  useEffect(() => {
    if (previousAuth.current === 'signedIn' && authStatus === 'signedOut') router.replace('/');
    previousAuth.current = authStatus;
  }, [authStatus]);

  // Apply the saved language before anything else renders.
  useEffect(() => {
    let alive = true;
    Promise.all([loadLanguage(db), usePrefsStore.getState().load(db)])
      .catch(() => {})
      .finally(() => {
        if (alive) setLangReady(true);
      });
    return () => {
      alive = false;
    };
  }, [db]);

  useEffect(() => {
    if (langReady && status === 'idle') load(db);
  }, [db, status, load, langReady]);

  useEffect(() => {
    analytics.init();
    configureNotifications();
    initPro(db);
    useAuthStore.getState().init(db).catch(() => {});
    refreshReminders(db);
    icloudBackup.maybeAutoBackup(db);
    googleBackup.maybeAutoBackup(db);
    const sub = AppState.addEventListener('change', (state) => {
      if (state !== 'active') return;
      icloudBackup.maybeAutoBackup(db);
      googleBackup.maybeAutoBackup(db);
    });
    importWeights(db)
      .then((n) => {
        if (n > 0) load(db);
      })
      .catch(() => {});
    return () => sub.remove();
  }, [db, initPro, load]);

  if (status === 'error') {
    return (
      <Screen>
        <View style={{ gap: spacing.lg, marginTop: spacing.xxl }}>
          <AppText variant="title">{t('layout.couldNotLoad')}</AppText>
          <AppText color={colors.textSecondary}>{error}</AppText>
          <Button label={t('common.actions.retry')} onPress={() => load(db)} />
        </View>
      </Screen>
    );
  }
  if (!langReady || status !== 'ready' || authStatus === 'loading') return <Loading />;

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="onboarding" options={{ gestureEnabled: false }} />
      <Stack.Screen name="workout/index" options={{ presentation: 'fullScreenModal' }} />
      <Stack.Screen name="pro" options={{ presentation: 'modal' }} />
      <Stack.Screen name="auth" options={{ gestureEnabled: false }} />
      <Stack.Screen name="intro" options={{ gestureEnabled: false }} />
      <Stack.Screen name="log-weight" options={{ presentation: 'modal' }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider value={navigationTheme}>
      <StatusBar style="light" />
      <Suspense fallback={<Loading />}>
        <SQLiteProvider databaseName={DATABASE_NAME} onInit={migrate} useSuspense>
          <Bootstrap />
        </SQLiteProvider>
      </Suspense>
    </ThemeProvider>
  );
}

/** Shown if anything below throws during render (including a failed migration). */
export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  const t = useT();
  return (
    <Screen>
      <View style={{ gap: spacing.lg, marginTop: spacing.xxl }}>
        <AppText variant="title">{t('common.status.somethingWentWrong')}</AppText>
        <AppText color={colors.textSecondary}>{t('layout.errorDetails', { message: error.message })}</AppText>
        <Button label={t('common.actions.retry')} onPress={retry} />
      </View>
    </Screen>
  );
}
