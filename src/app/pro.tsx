import { useEffect } from 'react';
import { analytics } from '../services/analytics';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { View } from 'react-native';
import { ScreenHeader } from '../components/common';
import { ProPlans } from '../components/ProPlans';
import { AppText, Button, Card, Divider, Screen } from '../components/ui';
import { FREE_PLAN_LIMIT, PRO_FEATURES, TIER_LIMITS, type Tier, type TierLimits } from '../domain/pro';
import { useT, type TFunction } from '../i18n';
import { colors, spacing } from '../theme';

export default function ProScreen() {
  const t = useT();
  useEffect(() => analytics.track('paywall_view'), []);
  return (
    <Screen edges={['top', 'bottom']}>
      <ScreenHeader title={t('paywall.title')} />

      <AppText variant="title" style={{ marginBottom: spacing.sm }}>
        {t('paywall.headline')}
      </AppText>
      <AppText color={colors.textSecondary} style={{ marginBottom: spacing.lg }}>
        {t('paywall.intro')}
      </AppText>

      <Card style={{ gap: spacing.md }}>
        {PRO_FEATURES.map((f) => (
          <View key={f} style={{ flexDirection: 'row', gap: spacing.md }}>
            <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <AppText variant="bodyStrong">{t(`pro.features.${f}.title`)}</AppText>
              <AppText variant="caption" color={colors.textSecondary}>
                {t(`pro.features.${f}.description`, { limit: FREE_PLAN_LIMIT, days: TIER_LIMITS.free.historyDays ?? 0 })}
              </AppText>
            </View>
          </View>
        ))}
      </Card>

      <View style={{ gap: spacing.md, marginTop: spacing.xl }}>
        <AppText variant="heading">{t('paywall.compare.title')}</AppText>
        <CompareTable />
      </View>

      <View style={{ gap: spacing.md, marginTop: spacing.xl }}>
        <AppText variant="heading">{t('paywall.plans.title')}</AppText>
        <ProPlans />
        <Button label={t('paywall.privacyPolicy')} variant="ghost" onPress={() => router.push('/privacy')} />
      </View>
    </Screen>
  );
}

const TIERS: Tier[] = ['free', 'pro', 'lifetime'];

type Row = { id: 'plans' | 'history' | 'measurements' | 'photos' | 'aiCoach' | 'foodScan' | 'stats' | 'report'; value: (l: TierLimits, t: TFunction) => string };

const count = (n: number, t: TFunction) => (Number.isFinite(n) ? String(n) : t('paywall.compare.unlimited'));
const perMonth = (n: number, t: TFunction) => t('paywall.compare.perMonth', { count: n });

const ROWS: Row[] = [
  { id: 'plans', value: (l, t) => count(l.plans, t) },
  {
    id: 'history',
    value: (l, t) => (l.historyDays === null ? t('paywall.compare.unlimited') : t('paywall.compare.days', { count: l.historyDays })),
  },
  { id: 'measurements', value: (l, t) => count(l.measurementDays, t) },
  { id: 'photos', value: (l, t) => count(l.progressPhotos, t) },
  { id: 'aiCoach', value: (l, t) => perMonth(l.aiCoachPerMonth, t) },
  { id: 'foodScan', value: (l, t) => perMonth(l.foodScansPerMonth, t) },
  { id: 'stats', value: (l, t) => t(l.advancedStats ? 'paywall.compare.advanced' : 'paywall.compare.basic') },
  { id: 'report', value: (l, t) => t(l.advancedStats ? 'paywall.compare.detailed' : 'paywall.compare.brief') },
];

/** Free / Pro / Lifetime limits side by side, straight from TIER_LIMITS. */
function CompareTable() {
  const t = useT();
  const cell = { flex: 1, textAlign: 'center' as const };
  return (
    <Card style={{ gap: spacing.sm }}>
      <View style={{ flexDirection: 'row' }}>
        <View style={{ flex: 1.4 }} />
        {TIERS.map((tier) => (
          <AppText key={tier} variant="label" color={tier === 'free' ? colors.textSecondary : colors.gold} style={cell}>
            {t(`paywall.compare.${tier}`)}
          </AppText>
        ))}
      </View>
      {ROWS.map((r) => (
        <View key={r.id}>
          <Divider />
          <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.xs }}>
            <AppText variant="caption" color={colors.textSecondary} style={{ flex: 1.4 }}>
              {t(`paywall.compare.${r.id}`)}
            </AppText>
            {TIERS.map((tier) => (
              <AppText key={tier} variant="caption" color={tier === 'free' ? colors.textSecondary : colors.text} style={cell}>
                {r.value(TIER_LIMITS[tier], t)}
              </AppText>
            ))}
          </View>
        </View>
      ))}
      <AppText variant="caption" color={colors.muted} style={{ marginTop: spacing.xs }}>
        {t('paywall.compare.note')}
      </AppText>
    </Card>
  );
}
