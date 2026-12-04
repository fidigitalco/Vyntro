import { router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useState } from 'react';
import { View } from 'react-native';
import { Pill, ProBadge, ScreenHeader } from '../../components/common';
import { AppText, Button, Card, Screen } from '../../components/ui';
import { PLAN_TEMPLATES, type PlanTemplate } from '../../data/templates';
import { experienceLabel } from '../../domain/labels';
import { adoptTemplate } from '../../lib/planActions';
import { recommendPlan, scoreTemplate } from '../../domain/planRecommendation';
import { useProfileStore } from '../../state/profileStore';
import { useProStore } from '../../state/proStore';
import { colors, spacing } from '../../theme';
import { useT } from '../../i18n';

export default function Templates() {
  const db = useSQLiteContext();
  const t = useT();
  const profile = useProfileStore((s) => s.profile);
  const isPro = useProStore((s) => s.isPro);
  const [busy, setBusy] = useState<string | null>(null);

  // The app's recommendation first, then the rest by fit. The user chooses.
  const recommended = profile ? recommendPlan(profile, { isPro }).template.id : null;
  const sorted = [...PLAN_TEMPLATES].sort((a, b) =>
    profile ? (b.id === recommended ? 1 : 0) - (a.id === recommended ? 1 : 0) || scoreTemplate(b, profile) - scoreTemplate(a, profile) : 0,
  );

  const use = async (tpl: PlanTemplate) => {
    setBusy(tpl.id);
    const id = await adoptTemplate(db, tpl, isPro);
    setBusy(null);
    if (id) router.replace({ pathname: '/plans/[id]', params: { id } });
  };

  return (
    <Screen>
      <ScreenHeader title={t('plans.templates.title')} subtitle={t('plans.templates.subtitle')} />
      <View style={{ gap: spacing.md }}>
        {sorted.map((tpl) => {
          const sets = tpl.days.reduce((n, d) => n + d.exercises.reduce((m, e) => m + e.sets, 0), 0);
          return (
            <Card key={tpl.id} style={{ gap: spacing.sm }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                <AppText variant="bodyStrong" style={{ flex: 1 }}>
                  {t(`templates.plans.${tpl.id}.name`)}
                </AppText>
                {tpl.pro ? <ProBadge /> : null}
              </View>
              <AppText variant="caption" color={colors.textSecondary}>
                {t(`templates.plans.${tpl.id}.description`)}
              </AppText>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
                <Pill label={experienceLabel(tpl.level)} />
                <Pill label={t('plans.templates.setsPerSession', { count: Math.round(sets / tpl.days.length) })} />
                {tpl.id === recommended ? <Pill label={t('plans.recommend.badge')} color={colors.primary} /> : null}
              </View>
              <AppText variant="caption" color={colors.muted}>
                {tpl.days.map((d) => t(`templates.days.${d.nameKey}`)).join(' · ')}
              </AppText>
              <Button
                label={tpl.pro && !isPro ? t('plans.templates.unlock') : t('plans.templates.use')}
                variant={tpl.pro && !isPro ? 'secondary' : 'primary'}
                loading={busy === tpl.id}
                onPress={() => use(tpl)}
              />
            </Card>
          );
        })}
      </View>
    </Screen>
  );
}
