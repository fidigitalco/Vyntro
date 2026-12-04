import { Ionicons } from '@expo/vector-icons';
import * as AppleAuthentication from 'expo-apple-authentication';
import { router, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Platform, Pressable, View } from 'react-native';
import { BrandMark } from '../components/BrandMark';
import { AppText, Button, Card, Field, Row, Screen } from '../components/ui';
import { errorText, useT } from '../i18n';
import { AuthCanceled, authService, MIN_PASSWORD } from '../services/auth/authService';
import { useProfileStore } from '../state/profileStore';
import { checkDeviceOwner, useAuthStore } from '../state/authStore';
import { clearDeviceData } from '../lib/resetDevice';
import { colors, radius, spacing, TOUCH_TARGET } from '../theme';

type Mode = 'signIn' | 'signUp';

/** Sign in / sign up with Apple, Google or email, with password reset. */
export default function AuthScreen() {
  const db = useSQLiteContext();
  const t = useT();
  const params = useLocalSearchParams<{ mode?: Mode }>();
  const [mode, setMode] = useState<Mode>(params.mode === 'signUp' ? 'signUp' : 'signIn');
  const [appleOk, setAppleOk] = useState(false);
  const [providers, setProviders] = useState({ appleWeb: false, google: false });
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState<null | 'apple' | 'google' | 'email'>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    authService.appleAvailable().then((ok) => alive && setAppleOk(ok));
    authService.providers().then((p) => alive && setProviders({ appleWeb: p.appleWeb, google: p.google }));
    return () => {
      alive = false;
    };
  }, []);

  /** Use the account name for the local profile if the user hasn't set one. */
  const adoptName = async (n: string | null | undefined) => {
    const clean = n?.trim();
    const { profile, update } = useProfileStore.getState();
    if (clean && profile && !profile.name) await update(db, { name: clean }).catch(() => {});
  };

  /**
   * One device belongs to one account: a different account must clear the
   * previous account's local data first. Then continue into the app.
   */
  const afterSignIn = async () => {
    const user = await authService.currentUser();
    if (!user) return;
    if ((await checkDeviceOwner(db, user.id)) === 'ok') return router.replace('/');
    Alert.alert(t('account.otherAccountTitle'), t('account.otherAccountBody'), [
      { text: t('account.signOut'), style: 'cancel', onPress: () => authService.signOut().catch(() => {}) },
      {
        text: t('account.otherAccountConfirm'),
        style: 'destructive',
        onPress: async () => {
          await clearDeviceData(db);
          await checkDeviceOwner(db, user.id);
          router.replace('/');
        },
      },
    ]);
  };

  const run = async (kind: 'apple' | 'google' | 'email', fn: () => Promise<boolean>) => { // i18n-ignore
    setBusy(kind);
    setError(null);
    setNotice(null);
    try {
      const done = await fn();
      if (done) await afterSignIn();
    } catch (e) {
      if (!(e instanceof AuthCanceled)) setError(errorText(e, t));
    } finally {
      setBusy(null);
    }
  };

  const apple = () =>
    run('apple', async () => {
      if (Platform.OS === 'ios') {
        const { givenName } = await authService.signInWithApple();
        await adoptName(givenName);
      } else {
        await authService.signInWithOAuth('apple');
      }
      return true;
    });

  const google = () =>
    run('google', async () => {
      await authService.signInWithOAuth('google');
      await adoptName((await authService.currentUser())?.name?.split(' ')[0]);
      return true;
    });

  const submitEmail = () =>
    run('email', async () => {
      if (mode === 'signIn') {
        await authService.signInWithEmail(email, password);
        return true;
      }
      const res = await authService.signUpWithEmail(email, password, name.trim() || null);
      await adoptName(name);
      if (res.status === 'confirmEmail') {
        setNotice(t('account.confirmBody', { email: email.trim() }));
        setMode('signIn');
        return false;
      }
      return true;
    });

  const forgot = () => {
    if (!email.trim()) {
      setNotice(null);
      setError(t('account.enterEmailFirst'));
      return;
    }
    run('email', async () => {
      await authService.resetPassword(email);
      setNotice(t('account.resetSent', { email: email.trim() }));
      return false;
    });
  };

  const switchMode = () => {
    setMode(mode === 'signUp' ? 'signIn' : 'signUp');
    setError(null);
    setNotice(null);
  };

  const isSignUp = mode === 'signUp';
  const disabled = busy !== null;

  return (
    <Screen>
      <View style={{ gap: spacing.xs, marginTop: spacing.lg, marginBottom: spacing.md }}>
        <BrandMark />
        <AppText variant="title" accessibilityRole="header">
          {isSignUp ? t('account.signUpTitle') : t('account.signInTitle')}
        </AppText>
        <AppText color={colors.textSecondary}>{t('account.subtitle')}</AppText>
      </View>

      <View style={{ gap: spacing.md, marginTop: spacing.sm }}>
        {appleOk ? (
          <AppleAuthentication.AppleAuthenticationButton
            buttonType={isSignUp ? AppleAuthentication.AppleAuthenticationButtonType.SIGN_UP : AppleAuthentication.AppleAuthenticationButtonType.CONTINUE}
            buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.WHITE}
            cornerRadius={radius.md}
            style={{ width: '100%', height: TOUCH_TARGET + 4 }}
            onPress={() => {
              if (!disabled) apple();
            }}
          />
        ) : Platform.OS === 'android' && providers.appleWeb ? (
          <ProviderButton icon="logo-apple" label={t('account.withApple')} onPress={apple} busy={busy === 'apple'} disabled={disabled} />
        ) : null}
        {providers.google ? (
          <ProviderButton icon="logo-google" label={t('account.withGoogle')} onPress={google} busy={busy === 'google'} disabled={disabled} />
        ) : null}
      </View>

      <Row style={{ marginVertical: spacing.lg, gap: spacing.md }}>
        <View style={{ flex: 1, height: 1, backgroundColor: colors.divider }} />
        <AppText variant="caption" color={colors.muted}>
          {t('account.orEmail')}
        </AppText>
        <View style={{ flex: 1, height: 1, backgroundColor: colors.divider }} />
      </Row>

      <View style={{ gap: spacing.md }}>
        {isSignUp ? (
          <Field label={t('account.name')} value={name} onChangeText={setName} autoCapitalize="words" textContentType="givenName" autoComplete="given-name" maxLength={40} />
        ) : null}
        <Field
          label={t('account.email')}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          textContentType={isSignUp ? 'username' : 'emailAddress'}
          autoComplete="email"
          maxLength={254}
        />
        <View>
          <Field
            label={t('account.password')}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPw}
            autoCapitalize="none"
            autoCorrect={false}
            textContentType={isSignUp ? 'newPassword' : 'password'}
            autoComplete={isSignUp ? 'new-password' : 'current-password'}
            hint={isSignUp ? t('account.passwordHint', { min: MIN_PASSWORD }) : undefined}
            maxLength={128}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={showPw ? t('account.hidePassword') : t('account.showPassword')}
            onPress={() => setShowPw(!showPw)}
            hitSlop={10}
            style={{ position: 'absolute', right: spacing.md, top: 34 }}
          >
            <Ionicons name={showPw ? 'eye-off-outline' : 'eye-outline'} size={22} color={colors.muted} />
          </Pressable>
        </View>
        {!isSignUp ? (
          <Pressable accessibilityRole="button" onPress={forgot} disabled={disabled} hitSlop={8} style={{ alignSelf: 'flex-end', marginTop: -spacing.xs }}>
            <AppText variant="caption" color={colors.primary} style={{ fontWeight: '600' }}>
              {t('account.forgot')}
            </AppText>
          </Pressable>
        ) : null}

        {error ? <AppText color={colors.error}>{error}</AppText> : null}
        {notice ? (
          <Card style={{ borderColor: colors.primary }}>
            <AppText>{notice}</AppText>
          </Card>
        ) : null}

        <Button
          label={isSignUp ? t('account.signUp') : t('account.signIn')}
          onPress={submitEmail}
          disabled={disabled || !email.trim() || !password}
        />
        <Button label={isSignUp ? t('account.switchToSignIn') : t('account.switchToSignUp')} variant="ghost" onPress={switchMode} />
      </View>

      <View style={{ marginTop: spacing.xl, gap: spacing.sm, alignItems: 'center' }}>
        <Button
          label={t('account.replayIntro')}
          variant="ghost"
          onPress={() => {
            useAuthStore.setState({ introSeen: false });
            router.replace('/intro');
          }}
        />
        <Pressable accessibilityRole="link" onPress={() => router.push('/privacy')}>
          <AppText variant="caption" color={colors.muted} style={{ textAlign: 'center' }}>
            {t('account.terms')}
          </AppText>
        </Pressable>
      </View>
    </Screen>
  );
}

function ProviderButton({ icon, label, onPress, busy, disabled }: { icon: 'logo-google' | 'logo-apple'; label: string; onPress: () => void; busy: boolean; disabled: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled, busy }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: TOUCH_TARGET + 4,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.divider,
        backgroundColor: colors.elevated,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.sm,
        opacity: pressed || disabled ? 0.7 : 1,
      })}
    >
      {busy ? <ActivityIndicator color={colors.text} /> : <Ionicons name={icon} size={20} color={colors.text} />}
      <AppText variant="bodyStrong">{label}</AppText>
    </Pressable>
  );
}
