import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { View } from 'react-native';
import { BarChart, LineChart } from '../../components/charts';
import { ListRow, ProBadge } from '../../components/common';
import { AppText, Button, Card, Divider, EmptyState, Row, Screen, SectionHeader, SegmentedControl } from '../../components/ui';
import { EXERCISE_SEED } from '../../data/exercises';
import { muscleLabel } from '../../domain/labels';
import type { BodyWeightEntry } from '../../domain/models';
import { ALL_CHART_RANGES, FREE_CHART_RANGES, RANGE_DAYS, type ChartRange } from '../../domain/pro';
import { formatWeight, toDisplayWeight, weightUnit } from '../../domain/units';
import { weeklyVolume, type MuscleVolume } from '../../domain/volume';
import { formatDate, formatDay, useT } from '../../i18n';
import { exerciseName } from '../../i18n/exercises';
import { startOfWeek } from '../../lib/dates';
import { bodyWeightRepository } from '../../repositories/bodyWeightRepository';
import { workoutRepository, type WorkoutHistoryItem } from '../../repositories/workoutRepository';
import { useProfileStore } from '../../state/profileStore';
import { useUnits } from '../../state/units';
import { useProStore } from '../../state/proStore';
import { colors, spacing } from '../../theme';

const WEEKS = 8;
const SEED_IDS = new Set(EXERCISE_SEED.map((e) => e.id));
/** Logged-exercise rows carry the stored (English) name; built-ins are shown in the current language. */
const localName = (id: string, name: string) =>
  exerciseName({ id, name, instructions: '', safetyNotes: '', isCustom: !SEED_IDS.has(id) });

export default function Progress() {
  const t = useT();
  const db = useSQLiteContext();
  const profile = useProfileStore((s) => s.profile);
  const units = useUnits().weight;
  const isPro = useProStore((s) => s.isPro);
  const [entries, setEntries] = useState<BodyWeightEntry[]>([]);
  const [recent, setRecent] = useState<WorkoutHistoryItem[]>([]);
  const [thisWeek, setThisWeek] = useState<MuscleVolume[]>([]);
  const [logged, setLogged] = useState<{ exerciseId: string; name: string; sessions: number; lastAt: string }[]>([]);
  const [range, setRange] = useState<ChartRange>('30d');
  const [showAll, setShowAll] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      setNow(Date.now());
      (async () => {
        const weekStart = startOfWeek();
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekEnd.getDate() + 7);
        const [e, h, v, l] = await Promise.all([
          bodyWeightRepository.list(db),
          workoutRepository.history(db, 200),
          workoutRepository.volumeSets(db, weekStart.toISOString(), weekEnd.toISOString()),
          workoutRepository.loggedExercises(db),
        ]);
        if (!alive) return;
        setEntries(e);
        setRecent(h);
        setThisWeek(weeklyVolume(v));
        setLogged(l);
      })();
      return () => {
        alive = false;
      };
    }, [db]),
  );

  if (!profile) return null;

  // Per-week buckets for the last 8 weeks (oldest first).
  const weekStarts = Array.from({ length: WEEKS }, (_, i) => {
    const s = startOfWeek();
    s.setDate(s.getDate() - (WEEKS - 1 - i) * 7);
    return s;
  });
  const bucket = (iso: string) => {
    const ts = Date.parse(iso);
    for (let i = WEEKS - 1; i >= 0; i--) if (ts >= weekStarts[i].getTime()) return i;
    return -1;
  };
  const perWeekWorkouts = Array(WEEKS).fill(0);
  const perWeekSets = Array(WEEKS).fill(0);
  for (const w of recent) {
    const b = bucket(w.startedAt);
    if (b >= 0) {
      perWeekWorkouts[b] += 1;
      perWeekSets[b] += w.workingSets;
    }
  }
  const weekLabel = (d: Date) => `${d.getDate()}/${d.getMonth() + 1}`;

  // Body weight chart
  const days = RANGE_DAYS[range];
  const since = days ? now - days * 86400000 : 0;
  const points = entries.filter((e) => Date.parse(e.measuredOn) >= since).map((e) => ({ x: Date.parse(e.measuredOn), y: toDisplayWeight(e.weightKg, units) }));
  const last = entries[entries.length - 1];
  const firstInRange = entries.find((e) => Date.parse(e.measuredOn) >= since);
  const change = last && firstInRange && firstInRange !== last ? toDisplayWeight(last.weightKg, units) - toDisplayWeight(firstInRange.weightKg, units) : null;
  const rangeOptions = (isPro ? ALL_CHART_RANGES : FREE_CHART_RANGES).map((r) => ({ value: r, label: t(`common.chartRanges.${r}`) }));

  const trained = thisWeek.filter((m) => m.sets > 0).sort((a, b) => b.sets - a.sets);

  return (
    <Screen>
      <AppText variant="title" accessibilityRole="header" style={{ marginTop: spacing.sm }}>
        {t('progress.title')}
      </AppText>

      <SectionHeader title={t('progress.consistency.title')} subtitle={t('progress.consistency.subtitle', { target: profile.daysPerWeek })} />
      <Card>
        {recent.length === 0 ? (
          <EmptyState title={t('progress.consistency.emptyTitle')} body={t('progress.consistency.emptyBody')} />
        ) : (
          <>
            <BarChart
              bars={perWeekWorkouts.map((v, i) => ({
                label: weekLabel(weekStarts[i]),
                value: v,
                color: v >= profile.daysPerWeek ? colors.primary : colors.secondary,
              }))}
              accessibilityLabel={t('progress.consistency.workoutsChart')}
            />
            <Divider />
            <AppText variant="label" color={colors.textSecondary}>
              {t('progress.consistency.setsLabel')}
            </AppText>
            <BarChart
              bars={perWeekSets.map((v, i) => ({ label: weekLabel(weekStarts[i]), value: v, color: colors.muted }))}
              height={120}
              accessibilityLabel={t('progress.consistency.setsChart')}
            />
          </>
        )}
      </Card>

      <SectionHeader title={t('progress.balance.title')} subtitle={t('progress.balance.subtitle')} />
      <Card style={{ gap: spacing.sm }}>
        {trained.length === 0 ? (
          <AppText color={colors.textSecondary}>{t('progress.balance.empty')}</AppText>
        ) : (
          <AppText color={colors.textSecondary}>
            {trained
              .slice(0, 5)
              .map((m) => t('progress.balance.item', { muscle: muscleLabel(m.muscle), sets: m.sets }))
              .join(' · ')}
            {trained.length > 5 ? ' …' : ''}
          </AppText>
        )}
        <Button label={t('progress.balance.open')} variant="secondary" onPress={() => router.push('/volume')} />
      </Card>

      <SectionHeader title={t('progress.strength.title')} subtitle={t('progress.strength.subtitle')} />
      <Card>
        {logged.length === 0 ? (
          <AppText color={colors.textSecondary}>{t('progress.strength.empty')}</AppText>
        ) : (
          logged.slice(0, 12).map((e) => (
            <ListRow
              key={e.exerciseId}
              title={localName(e.exerciseId, e.name)}
              subtitle={t('progress.strength.row', {
                count: e.sessions,
                date: formatDate(e.lastAt, { day: 'numeric', month: 'short', year: 'numeric' }),
              })}
              onPress={() => router.push({ pathname: '/exercises/[id]', params: { id: e.exerciseId } })}
            />
          ))
        )}
      </Card>

      <SectionHeader title={t('progress.bodyWeight.title')} subtitle={t('progress.bodyWeight.subtitle')} />
      <Card style={{ gap: spacing.md }}>
        {entries.length === 0 ? (
          <EmptyState
            title={t('progress.bodyWeight.emptyTitle')}
            body={t('progress.bodyWeight.emptyBody')}
            action={<Button label={t('progress.bodyWeight.log')} variant="secondary" onPress={() => router.push('/log-weight')} />}
          />
        ) : (
          <>
            <Row style={{ justifyContent: 'space-between' }}>
              <View>
                <AppText variant="caption" color={colors.textSecondary}>
                  {t('progress.bodyWeight.latest', { date: formatDay(last.measuredOn) })}
                </AppText>
                <AppText variant="metric">{formatWeight(last.weightKg, units)}</AppText>
              </View>
              {change !== null ? (
                <View style={{ alignItems: 'flex-end' }}>
                  <AppText variant="caption" color={colors.textSecondary}>
                    {t('progress.bodyWeight.change', { range: t(`common.chartRanges.${range}`) })}
                  </AppText>
                  <AppText variant="bodyStrong">
                    {change > 0 ? '+' : ''}
                    {change.toFixed(1)} {weightUnit(units)}
                  </AppText>
                </View>
              ) : null}
            </Row>
            <SegmentedControl<ChartRange> accessibilityLabel={t('progress.bodyWeight.chartRange')} value={range} onChange={setRange} options={rangeOptions} />
            {!isPro ? (
              <Row style={{ gap: spacing.xs }}>
                <ProBadge />
                <AppText variant="caption" color={colors.muted}>
                  {t('progress.bodyWeight.proRanges')}
                </AppText>
              </Row>
            ) : null}
            <LineChart points={points} unit={` ${weightUnit(units)}`} accessibilityLabel={t('progress.bodyWeight.chart')} />
            <Divider />
            {[...entries]
              .reverse()
              .slice(0, showAll ? undefined : 10)
              .map((e) => (
                <Row key={e.id} style={{ justifyContent: 'space-between' }}>
                  <AppText color={colors.textSecondary}>{formatDay(e.measuredOn)}</AppText>
                  <AppText>{formatWeight(e.weightKg, units)}</AppText>
                </Row>
              ))}
            {entries.length > 10 ? (
              <Button label={showAll ? t('common.actions.showFewer') : t('progress.bodyWeight.showAll', { count: entries.length })} variant="ghost" onPress={() => setShowAll(!showAll)} />
            ) : null}
            <Button label={t('progress.bodyWeight.log')} variant="ghost" onPress={() => router.push('/log-weight')} />
          </>
        )}
      </Card>

      <SectionHeader title={t('progress.body.title')} />
      <Card>
        <ListRow icon="resize" title={t('progress.body.measurements')} subtitle={t('progress.body.measurementsSubtitle')} onPress={() => router.push('/measurements')} />
        <ListRow icon="camera" title={t('progress.body.photos')} subtitle={t('progress.body.photosSubtitle')} onPress={() => router.push('/photos')} />
      </Card>
    </Screen>
  );
}
