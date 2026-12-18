import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { HBarRow } from '../components/charts';
import { IconButton, ProGate, ScreenHeader } from '../components/common';
import { InsightRow } from '../components/InsightsCard';
import { AppText, Card, Divider, Row, Screen, SectionHeader } from '../components/ui';
import { muscleLabel } from '../domain/labels';
import { formatSignedWeight, formatWeight } from '../domain/units';
import { formatDay, useT } from '../i18n';
import { exerciseName } from '../i18n/exercises';
import { isBuiltInExercise, weeklyReport, type WeeklyReport } from '../services/insightsData';
import { useProfileStore } from '../state/profileStore';
import { useUnits } from '../state/units';
import { useProStore } from '../state/proStore';
import { colors, spacing } from '../theme';

export default function Report() {
  const db = useSQLiteContext();
  const t = useT();
  const profile = useProfileStore((s) => s.profile);
  const units = useUnits().weight;
  const detailed = useProStore((s) => s.limits.advancedStats);
  const [offset, setOffset] = useState(0);
  const [r, setR] = useState<WeeklyReport | null>(null);

  useEffect(() => {
    if (!profile) return;
    let alive = true;
    weeklyReport(db, profile, offset).then((x) => alive && setR(x));
    return () => {
      alive = false;
    };
  }, [db, profile, offset]);

  if (!profile) return null;
  const maxSets = Math.max(1, ...(r?.muscles.map((m) => m.sets) ?? [1]));
  const prName = (id: string, name: string) =>
    exerciseName({
      id,
      name,
      instructions: '',
      safetyNotes: '',
      isCustom: !isBuiltInExercise(id),
    });

  return (
    <Screen>
      <ScreenHeader title={t('report.title')} />
      <Row style={{ justifyContent: 'space-between' }}>
        <IconButton icon="chevron-back" label={t('report.prevWeek')} onPress={() => setOffset(offset - 1)} />
        <AppText variant="bodyStrong">
          {r
            ? t('report.weekOf', {
                date: formatDay(r.startDay, { day: 'numeric', month: 'long' }),
              })
            : ' '}
        </AppText>
        <IconButton icon="chevron-forward" label={t('report.nextWeek')} onPress={() => setOffset(offset + 1)} disabled={offset >= 0} />
      </Row>

      {r ? (
        <>
          <Card style={{ marginTop: spacing.md }}>
            <Row style={{ justifyContent: 'space-around' }}>
              <Stat label={t('report.workouts')} value={String(r.workouts)} />
              <Stat
                label={t('report.trainingTime')}
                value={t('report.duration', {
                  h: Math.floor(r.minutes / 60),
                  m: r.minutes % 60,
                })}
              />
              <Stat label={t('report.workingSets')} value={String(r.workingSets)} />
            </Row>
          </Card>

          <SectionHeader title={t('report.avgProtein')} />
          <Card>
            <AppText>
              {r.avgProteinG !== null
                ? t('report.avgProteinValue', {
                    value: r.avgProteinG,
                    days: r.proteinDays,
                  })
                : t('report.noFood')}
            </AppText>
          </Card>

          <SectionHeader title={t('report.weight')} />
          <Card>
            <AppText>{r.weightChangeKg !== null ? formatSignedWeight(r.weightChangeKg, units) : t('report.notEnoughWeight')}</AppText>
          </Card>

          {detailed ? (
            <>
              <SectionHeader title={t('report.muscles')} />
              <Card style={{ gap: spacing.md }}>
                {r.muscles.length === 0 ? (
                  <AppText color={colors.textSecondary}>{t('report.none')}</AppText>
                ) : (
                  r.muscles.map((m) => (
                    <HBarRow
                      key={m.muscle}
                      label={muscleLabel(m.muscle)}
                      value={m.sets}
                      max={maxSets}
                      valueLabel={t('common.count.sets', { count: m.sets })}
                    />
                  ))
                )}
              </Card>

              <SectionHeader title={t('report.improved')} />
              <Card style={{ gap: spacing.sm }}>
                {r.prs.length === 0 ? (
                  <AppText color={colors.textSecondary}>{t('report.none')}</AppText>
                ) : (
                  r.prs.map((p, i) => (
                    <View key={i}>
                      {i > 0 ? <Divider /> : null}
                      <AppText variant="bodyStrong">{prName(p.exerciseId, p.name)}</AppText>
                      <AppText variant="caption" color={colors.textSecondary}>
                        {p.kind === 'reps'
                          ? `${p.previous} → ${p.value}`
                          : `${formatWeight(p.previous, units)} → ${formatWeight(p.value, units)}`}
                      </AppText>
                    </View>
                  ))
                )}
              </Card>

              <SectionHeader title={t('report.focus')} />
              <Card style={{ gap: spacing.md }}>
                {r.focus.length === 0 ? (
                  <AppText color={colors.textSecondary}>{t('report.noFocus')}</AppText>
                ) : (
                  r.focus.map((i) => <InsightRow key={i.id} insight={i} units={units} />)
                )}
              </Card>
            </>
          ) : (
            <View style={{ marginTop: spacing.lg }}>
              <ProGate title={t('report.detailedTitle')} description={t('report.detailedBody')} />
            </View>
          )}
        </>
      ) : null}
    </Screen>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ alignItems: 'center', gap: 2, flex: 1 }}>
      <AppText variant="metric" style={{ fontSize: 22 }}>
        {value}
      </AppText>
      <AppText variant="caption" color={colors.textSecondary} style={{ textAlign: 'center' }}>
        {label}
      </AppText>
    </View>
  );
}
