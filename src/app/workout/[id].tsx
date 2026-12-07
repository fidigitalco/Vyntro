import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, View } from 'react-native';
import { ScreenHeader } from '../../components/common';
import { AppText, Button, Card, Divider, Row, Screen, SectionHeader } from '../../components/ui';
import type { UnitSystem } from '../../domain/models';
import { formatCardioSet, isCardio } from '../../domain/cardio';
import { formatWeight, toDisplayWeight, weightUnit } from '../../domain/units';
import {
  findPersonalRecords,
  summarySentence,
  workoutTotals,
  type PersonalRecord,
  type StatExercise,
  type WorkoutTotals,
} from '../../domain/workoutStats';
import { workoutRepository, type WorkoutDetail } from '../../repositories/workoutRepository';
import { useProfileStore } from '../../state/profileStore';
import { colors, spacing } from '../../theme';
import { formatDateTime, useT } from '../../i18n';
import { exerciseName } from '../../i18n/exercises';

const toStat = (d: WorkoutDetail): StatExercise[] =>
  d.exercises.map((e) => ({ exerciseId: e.exerciseId, name: exerciseName(e.exercise), loadType: e.exercise.loadType, sets: e.sets }));

export default function WorkoutSummary() {
  const db = useSQLiteContext();
  const t = useT();
  const { id, fresh } = useLocalSearchParams<{ id: string; fresh?: string }>();
  const units: UnitSystem = useProfileStore((s) => s.profile?.unitSystem ?? 'metric');
  const [detail, setDetail] = useState<WorkoutDetail | null>(null);
  const [totals, setTotals] = useState<WorkoutTotals | null>(null);
  const [prevTotals, setPrevTotals] = useState<WorkoutTotals | null>(null);
  const [prs, setPrs] = useState<PersonalRecord[]>([]);

  useEffect(() => {
    (async () => {
      const d = await workoutRepository.get(db, id);
      if (!d) return;
      setDetail(d);
      const stats = toStat(d);
      setTotals(workoutTotals(stats, d.workout.startedAt, d.workout.endedAt));
      const prev = await workoutRepository.previousComparable(db, d.workout);
      setPrevTotals(prev ? workoutTotals(toStat(prev), prev.workout.startedAt, prev.workout.endedAt) : null);
      const bests = await workoutRepository.bestsBefore(db, d.exercises.map((e) => e.exerciseId), d.workout.startedAt);
      setPrs(findPersonalRecords(stats, bests));
    })();
  }, [db, id]);

  if (!detail || !totals) {
    return (
      <Screen>
        <ScreenHeader title={t('workout.summary.title')} />
        <ActivityIndicator color={colors.primary} style={{ marginTop: spacing.xl }} accessibilityLabel={t('common.status.loading')} />
      </Screen>
    );
  }

  const u = weightUnit(units);
  // Back to wherever the workout was started (Today, Train, a calendar day…).
  const done = () => (router.canGoBack() ? router.back() : router.replace('/today'));

  const remove = () =>
    Alert.alert(t('workout.summary.deleteTitle'), t('workout.summary.deleteBody'), [
      { text: t('common.actions.cancel'), style: 'cancel' },
      {
        text: t('common.actions.delete'),
        style: 'destructive',
        onPress: async () => {
          await workoutRepository.remove(db, id);
          router.back();
        },
      },
    ]);

  const prLabel = (p: PersonalRecord) =>
    p.kind === 'heaviest'
      ? t('workout.summary.prHeaviest', { value: formatWeight(p.value, units), previous: formatWeight(p.previous, units) })
      : p.kind === 'e1rm'
        ? t('workout.summary.prE1rm', { value: formatWeight(p.value, units), previous: formatWeight(p.previous, units) })
        : t('workout.summary.prReps', { value: p.value, previous: p.previous });

  // One row per exercise: all its records together.
  const prGroups = prs.reduce<{ name: string; labels: string[] }[]>((acc, p) => {
    const g = acc.find((x) => x.name === p.name);
    if (g) g.labels.push(prLabel(p));
    else acc.push({ name: p.name, labels: [prLabel(p)] });
    return acc;
  }, []);

  return (
    <Screen>
      <ScreenHeader
        title={fresh ? t('workout.summary.complete') : detail.workout.name}
        subtitle={formatDateTime(detail.workout.startedAt, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
        onBack={done}
      />

      <Card style={{ gap: spacing.md }}>
        <Row style={{ justifyContent: 'space-around' }}>
          <Stat
            label={t('workout.summary.duration')}
            value={totals.durationMinutes !== null ? t('workout.summary.durationValue', { minutes: totals.durationMinutes }) : '—'}
          />
          <Stat label={t('workout.summary.sets')} value={String(totals.workingSets)} />
          <Stat label={t('workout.summary.exercises')} value={String(totals.exercisesDone)} />
          <Stat label={t('workout.summary.volumeUnit', { unit: u })} value={totals.volumeKg > 0 ? String(Math.round(toDisplayWeight(totals.volumeKg, units))) : '—'} />
        </Row>
        <AppText color={colors.textSecondary}>{summarySentence(t, totals, prs.length, prevTotals)}</AppText>
        {totals.volumeKg > 0 ? (
          <AppText variant="caption" color={colors.muted}>
            {t('workout.summary.volumeNote')}
          </AppText>
        ) : null}
      </Card>

      {prs.length > 0 ? (
        <>
          <SectionHeader title={t('workout.summary.prTitle')} subtitle={t('workout.summary.prSubtitle')} />
          <Card style={{ gap: spacing.sm }}>
            {prGroups.map((p) => (
              <Row key={p.name} style={{ alignItems: 'flex-start' }}>
                <Ionicons name="trophy" size={18} color={colors.primary} />
                <View style={{ flex: 1 }}>
                  <AppText variant="bodyStrong">{p.name}</AppText>
                  <AppText variant="caption" color={colors.textSecondary}>
                    {p.labels.join(' · ')}
                  </AppText>
                </View>
              </Row>
            ))}
          </Card>
        </>
      ) : null}

      {detail.workout.notes ? (
        <>
          <SectionHeader title={t('workout.notes')} />
          <Card>
            <AppText>{detail.workout.notes}</AppText>
          </Card>
        </>
      ) : null}

      {prevTotals ? (
        <>
          <SectionHeader title={t('workout.summary.vsPrevious')} />
          <Card style={{ gap: spacing.xs }}>
            <CompareRow label={t('workout.summary.workingSets')} now={totals.workingSets} prev={prevTotals.workingSets} />
            <CompareRow label={t('workout.summary.totalReps')} now={totals.totalReps} prev={prevTotals.totalReps} />
            {totals.volumeKg > 0 || prevTotals.volumeKg > 0 ? (
              <CompareRow
                label={t('workout.summary.volumeParen', { unit: u })}
                now={Math.round(toDisplayWeight(totals.volumeKg, units))}
                prev={Math.round(toDisplayWeight(prevTotals.volumeKg, units))}
              />
            ) : null}
          </Card>
        </>
      ) : null}

      <SectionHeader title={t('workout.summary.exercises')} />
      <Card>
        {detail.exercises.map((e, i) => (
          <View key={e.id}>
            {i > 0 ? <Divider /> : null}
            <AppText variant="bodyStrong">{exerciseName(e.exercise)}</AppText>
            {e.sets.map((s) => (
              <AppText key={s.id} color={s.isWarmup ? colors.warning : colors.textSecondary}>
                {isCardio(e.exercise) ? `${s.isWarmup ? t('workout.warmupShort') : s.setIndex + 1}.  ${formatCardioSet(s, units)}` : t('workout.summary.setLine', {
                  index: s.isWarmup ? t('workout.warmupShort') : s.setIndex + 1,
                  load: s.weightKg > 0 ? t('workout.summary.setLoad', { weight: toDisplayWeight(s.weightKg, units), unit: u }) : '',
                  reps: s.reps,
                  rpe: s.rpe !== null ? t('workout.summary.setRpe', { rpe: s.rpe }) : '',
                })}
              </AppText>
            ))}
          </View>
        ))}
      </Card>

      <Button label={t('common.actions.done')} onPress={done} style={{ marginTop: spacing.xl }} />
      {!fresh ? <Button label={t('workout.summary.deleteWorkout')} variant="danger" onPress={remove} style={{ marginTop: spacing.md }} /> : null}
    </Screen>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ alignItems: 'center', gap: 2 }}>
      <AppText variant="metric" style={{ fontSize: 22 }}>
        {value}
      </AppText>
      <AppText variant="caption" color={colors.textSecondary}>
        {label}
      </AppText>
    </View>
  );
}

function CompareRow({ label, now, prev }: { label: string; now: number; prev: number }) {
  const diff = now - prev;
  const diffColor = diff === 0 ? colors.muted : diff > 0 ? colors.primary : colors.warning;
  return (
    <Row style={{ justifyContent: 'space-between' }}>
      <AppText color={colors.textSecondary}>{label}</AppText>
      <AppText>
        {prev} → <AppText variant="bodyStrong">{now}</AppText>{' '}
        <AppText color={diffColor}>
          ({diff > 0 ? '+' : ''}
          {diff})
        </AppText>
      </AppText>
    </Row>
  );
}
