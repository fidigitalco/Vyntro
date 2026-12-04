import { router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useState } from 'react';
import { View } from 'react-native';
import { DEFAULT_WEEKDAYS } from '../data/templates';
import { weekdayShort } from '../domain/labels';
import { recommendPlan } from '../domain/planRecommendation';
import { useT } from '../i18n';
import { adoptTemplate } from '../lib/planActions';
import { useProfileStore } from '../state/profileStore';
import { useProStore } from '../state/proStore';
import { colors, spacing } from '../theme';
import { Pill } from './common';
import { AppText, Button, Card, Row } from './ui';

/** Shows the plan the app suggests for this profile. Nothing happens until the user taps "Use this plan". */
export function RecommendedPlanCard({ onAdopted }: { onAdopted?: (planId: string) => void }) {
  const db = useSQLiteContext();
  const t = useT();
  const profile = useProfileStore((s) => s.profile);
  const isPro = useProStore((s) => s.isPro);
  const [busy, setBusy] = useState(false);
  if (!profile) return null;

  const { template } = recommendPlan(profile, { isPro });
  const weekdays = DEFAULT_WEEKDAYS[template.days.length] ?? [];

  const use = async () => {
    setBusy(true);
    const id = await adoptTemplate(db, template, isPro);
    setBusy(false);
    if (id) onAdopted?.(id);
  };

  return (
    <Card style={{ gap: spacing.md, borderColor: colors.primary }}>
      <Row style={{ justifyContent: 'space-between' }}>
        <Pill label={t('plans.recommend.badge')} color={colors.primary} />
      </Row>
      <View style={{ gap: 2 }}>
        <AppText variant="heading">{t(`templates.plans.${template.id}.name`)}</AppText>
        {/* One sentence instead of a list of reasons. */}
        <AppText variant="caption" color={colors.textSecondary}>
          {t('plans.recommend.subtitle')}
        </AppText>
      </View>
      <AppText variant="caption" color={colors.muted}>
        {template.days.map((d) => t(`templates.days.${d.nameKey}`)).join(' · ')}
        {weekdays.length ? `\n${t('plans.recommend.schedule', { days: weekdays.map(weekdayShort).join(', ') })}` : ''}
      </AppText>
      <Button label={t('plans.recommend.use')} onPress={use} loading={busy} />
      <Button label={t('plans.recommend.other')} variant="ghost" onPress={() => router.push('/plans/templates')} />
    </Card>
  );
}
