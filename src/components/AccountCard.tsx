import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { resetDevice } from '../lib/resetDevice';
import { Alert, View } from 'react-native';
import { errorText, useT } from '../i18n';
import { authService } from '../services/auth/authService';
import { useAuthStore } from '../state/authStore';
import { colors, spacing } from '../theme';
import { AppText, Button, Card, Row } from './ui';

type T = ReturnType<typeof useT>;

/** Asks, then signs out. Never touches data on this device; the app returns to the sign-in screen. */
function confirmSignOut(t: T) {
  Alert.alert(t('account.signOutTitle'), t('account.signOutBody'), [
    { text: t('common.actions.cancel'), style: 'cancel' },
    { text: t('account.exit'), onPress: () => authService.signOut().catch(() => {}) },
  ]);
}

/** Profile card: sign in / sign up, or the signed-in account with a one-tap log out. */
export function AccountCard() {
  const t = useT();
  const { status, user } = useAuthStore();

  if (status === 'unavailable') {
    // Never show buttons that can't work; developers get a hint.
    return __DEV__ ? (
      <Card style={{ marginTop: spacing.md }}>
        <AppText variant="caption" color={colors.muted}>
          {t('account.notConfigured')}
        </AppText>
      </Card>
    ) : null;
  }
  if (status === 'loading') return null;

  if (status === 'signedOut' || !user) {
    return (
      <Card style={{ marginTop: spacing.md, gap: spacing.md }}>
        <Row style={{ gap: spacing.md }}>
          <Ionicons name="person-add-outline" size={24} color={colors.primary} />
          <View style={{ flex: 1, gap: 2 }}>
            <AppText variant="bodyStrong">{t('account.signedOutTitle')}</AppText>
            <AppText variant="caption" color={colors.textSecondary}>
              {t('account.signedOutBody')}
            </AppText>
          </View>
        </Row>
        <Row style={{ gap: spacing.sm }}>
          <Button label={t('account.signIn')} variant="secondary" style={{ flex: 1 }} onPress={() => router.push({ pathname: '/auth', params: { mode: 'signIn' } })} />
          <Button label={t('account.signUp')} style={{ flex: 1 }} onPress={() => router.push({ pathname: '/auth', params: { mode: 'signUp' } })} />
        </Row>
      </Card>
    );
  }

  return (
    <Card style={{ marginTop: spacing.md, gap: spacing.md }}>
      <Row style={{ gap: spacing.md }}>
        <Ionicons name={user.provider === 'apple' ? 'logo-apple' : user.provider === 'google' ? 'logo-google' : 'mail-outline'} size={24} color={colors.primary} />
        <View style={{ flex: 1, gap: 2 }}>
          <AppText variant="caption" color={colors.textSecondary}>
            {t('account.signedInAs')}
          </AppText>
          <AppText variant="bodyStrong" numberOfLines={1}>
            {user.name ?? user.email ?? t(`account.via.${user.provider}`)}
          </AppText>
          {user.name && user.email ? (
            <AppText variant="caption" color={colors.textSecondary} numberOfLines={1}>
              {user.email}
            </AppText>
          ) : null}
          <AppText variant="caption" color={colors.muted}>
            {t('account.viaLine', { provider: t(`account.via.${user.provider}`) })}
          </AppText>
        </View>
      </Row>
      <Button label={t('account.exit')} variant="secondary" onPress={() => confirmSignOut(t)} />
    </Card>
  );
}

/**
 * "Log out" (when signed in; never deletes data) and "Delete account",
 * which removes the account (if any) and all data on this device.
 */
export function LogoutCard() {
  const db = useSQLiteContext();
  const t = useT();
  const { status, user } = useAuthStore();
  const signedIn = status === 'signedIn' && !!user;


  const deleteAll = () =>
    Alert.alert(t('account.deleteAllTitle'), t('account.deleteAllBody'), [
      { text: t('common.actions.cancel'), style: 'cancel' },
      { text: t('account.exitBackupFirst'), onPress: () => router.push('/settings/data') },
      {
        text: t('account.deleteAllConfirm'),
        style: 'destructive',
        onPress: async () => {
          try {
            // Server account first: if that fails, nothing local is lost.
            if (signedIn) await authService.deleteAccount();
            await resetDevice(db);
            router.replace('/');
          } catch (e) {
            Alert.alert(t('common.status.somethingWentWrong'), errorText(e, t));
          }
        },
      },
    ]);

  return (
    <Card style={{ gap: spacing.sm }}>
      {signedIn ? (
        <>
          <Button label={t('account.exit')} variant="secondary" onPress={() => confirmSignOut(t)} />
          <View style={{ height: 1, backgroundColor: colors.divider, marginVertical: spacing.sm }} />
        </>
      ) : null}
      <AppText variant="caption" color={colors.textSecondary}>
        {t('account.deleteSubtitle')}
      </AppText>
      <Button label={t('account.deleteSection')} variant="danger" onPress={deleteAll} />
    </Card>
  );
}
