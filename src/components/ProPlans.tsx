import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Linking, Platform, Pressable, View } from 'react-native';
import { PLAN_ORDER, PRO_LIST_PRICES_USD, yearlyValue, type PlanKind } from '../domain/pro';
import { errorText, useT } from '../i18n';
import type { ProPackage } from '../services/purchases';
import { purchases } from '../services/purchases';
import { useProStore } from '../state/proStore';
import { colors, radius, spacing } from '../theme';
import { AppText, Button, Card, tapHaptic } from './ui';

interface PlanView {
  kind: PlanKind;
  /** Store package when the store is available; null → list price only (can't purchase here). */
  pkg: ProPackage | null;
  price: string;
}

/**
 * Subscription plans with clear prices: store prices when available,
 * otherwise "$" list prices (the store shows the final price before purchase).
 * Never simulates a purchase.
 */
export function ProPlans({ showFeaturesLink = false }: { showFeaturesLink?: boolean }) {
  const t = useT();
  const { isPro, storePro, packages, loadPackages, purchase, restore } = useProStore();
  const [selected, setSelected] = useState<PlanKind>('yearly');
  const [busy, setBusy] = useState<'buy' | 'restore' | null>(null);

  useEffect(() => {
    loadPackages();
  }, [loadPackages]);

  // Plain "$" list prices; the store sheet always shows the exact local price before purchase.
  const usd = (n: number) => '$' + n.toFixed(2);
  const plans: PlanView[] = PLAN_ORDER.map((kind) => {
    const pkg = packages.find((p) => p.kind === kind) ?? null;
    return { kind, pkg, price: pkg?.priceString || usd(PRO_LIST_PRICES_USD[kind]) };
  });
  const value = yearlyValue(PRO_LIST_PRICES_USD.monthly, PRO_LIST_PRICES_USD.yearly);
  const period: Record<PlanKind, string> = {
    monthly: t('paywall.plans.perMonth'),
    yearly: t('paywall.plans.perYear'),
    lifetime: t('paywall.plans.oneTime'),
  };

  const buy = async () => {
    const plan = plans.find((p) => p.kind === selected)!;
    if (!purchases.available || !plan.pkg) {
      Alert.alert(
        t('paywall.plans.unavailableTitle'),
        purchases.unavailableReason ? t(purchases.unavailableReason) : t('paywall.noOptions'),
      );
      return;
    }
    setBusy('buy');
    try {
      const r = await purchase(plan.pkg.id);
      if (r.status === 'purchased') Alert.alert(t('paywall.alerts.welcomeTitle'), t('paywall.alerts.welcomeMessage'));
      else if (r.status === 'not_entitled') Alert.alert(t('paywall.alerts.pendingTitle'), t('paywall.alerts.pendingMessage'));
    } catch (e) {
      Alert.alert(t('paywall.alerts.purchaseFailed'), errorText(e, t));
    } finally {
      setBusy(null);
    }
  };

  const doRestore = async () => {
    setBusy('restore');
    try {
      const ok = await restore();
      Alert.alert(
        t(ok ? 'paywall.alerts.restoredTitle' : 'paywall.alerts.nothingTitle'),
        t(ok ? 'paywall.alerts.restoredMessage' : 'paywall.alerts.nothingMessage'),
      );
    } catch (e) {
      Alert.alert(t('paywall.alerts.restoreFailed'), errorText(e, t));
    } finally {
      setBusy(null);
    }
  };

  const redeem = async () => {
    try {
      await purchases.redeemCode();
      if (Platform.OS === 'android') Alert.alert(t('paywall.plans.promoCode'), t('paywall.plans.promoAndroidHint'));
    } catch (e) {
      Alert.alert(t('paywall.plans.unavailableTitle'), errorText(e, t));
    }
  };

  const manage = () =>
    Linking.openURL(
      Platform.OS === 'ios' ? 'https://apps.apple.com/account/subscriptions' : 'https://play.google.com/store/account/subscriptions',
    );

  if (isPro) {
    return (
      <Card style={{ borderColor: colors.primary, gap: spacing.sm }}>
        <AppText variant="bodyStrong" color={colors.primary}>
          {t('paywall.active')}
        </AppText>
        {!storePro ? (
          <AppText variant="caption" color={colors.warning}>
            {t('paywall.devSwitch')}
          </AppText>
        ) : (
          <Button label={t('paywall.manage')} variant="secondary" onPress={manage} />
        )}
      </Card>
    );
  }

  return (
    <View style={{ gap: spacing.md }}>
      <AppText color={colors.textSecondary}>{t('paywall.plans.yourPlan', { plan: t('paywall.plans.free') })}</AppText>

      {plans.map((p) => {
        const isSel = selected === p.kind;
        return (
          <Pressable
            key={p.kind}
            onPress={() => {
              tapHaptic();
              setSelected(p.kind);
            }}
            accessibilityRole="radio"
            accessibilityState={{ selected: isSel }}
            accessibilityLabel={`${t(`paywall.packages.${p.kind}.title`)}, ${p.price} ${period[p.kind]}`}
            style={{
              borderRadius: radius.lg,
              borderWidth: isSel ? 2 : 1,
              borderColor: isSel ? colors.primary : colors.divider,
              backgroundColor: isSel ? colors.primaryTint : colors.surface,
              padding: spacing.lg,
              gap: spacing.xs,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm }}>
              <AppText variant="heading">{t(`paywall.packages.${p.kind}.title`)}</AppText>
              {p.kind === 'yearly' ? (
                <View style={{ backgroundColor: colors.gold, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 3 }}>
                  <AppText variant="caption" color={colors.bg} style={{ fontWeight: '700' }}>
                    {t('paywall.plans.bestValue')}
                  </AppText>
                </View>
              ) : null}
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: spacing.xs }}>
              <AppText variant="metric" color={isSel ? colors.primary : colors.text}>
                {p.price}
              </AppText>
              <AppText color={colors.textSecondary}>{period[p.kind]}</AppText>
            </View>
            {p.kind === 'yearly' && !p.pkg ? (
              <AppText variant="caption" color={colors.primary}>
                {t('paywall.plans.yearlyEquivalent', { price: usd(value.perMonth) })} · {t('paywall.plans.save', { pct: value.savePct })}
              </AppText>
            ) : null}
            <AppText variant="caption" color={colors.muted}>
              {t(`paywall.packages.${p.kind}.note`)}
            </AppText>
          </Pressable>
        );
      })}

      <Button label={t('common.actions.continue')} onPress={buy} loading={busy === 'buy'} />
      {purchases.available ? <Button label={t('paywall.restore')} variant="ghost" onPress={doRestore} loading={busy === 'restore'} /> : null}
      <Button label={t('paywall.plans.promoCode')} variant="ghost" onPress={redeem} />
      {showFeaturesLink ? <Button label={t('paywall.plans.seeFeatures')} variant="ghost" onPress={() => router.push('/pro')} /> : null}

      <AppText variant="caption" color={colors.muted}>
        {t('pro.disclosure')}
      </AppText>
    </View>
  );
}
