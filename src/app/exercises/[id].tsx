import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Alert, View } from 'react-native';
import { LineChart } from '../../components/charts';
import { Pill, ProGate, ScreenHeader } from '../../components/common';
import { ExerciseMotion } from '../../components/ExerciseMotion';
import { MuscleMap } from '../../components/MuscleMap';
import { AppText, Button, Card, Divider, Row, Screen, SectionHeader, SegmentedControl } from '../../components/ui';
import { formatCardioSet, isCardio } from '../../domain/cardio';
import { exerciseEquipmentLabel, loadTypeLabel, mechanicLabel, muscleLabel } from '../../domain/labels';
import type { Exercise } from '../../domain/models';
import { ALL_CHART_RANGES, RANGE_DAYS, type ChartRange } from '../../domain/pro';
import type { SessionPerformance } from '../../domain/progression';
import { formatWeight, toDisplayWeight, weightUnit } from '../../domain/units';
import { riskyFor } from '../../domain/planAdaptation';
import { estimateOneRepMax } from '../../domain/workoutStats';
import { exerciseRepository } from '../../repositories/exerciseRepository';
import { workoutRepository } from '../../repositories/workoutRepository';
import { useProfileStore } from '../../state/profileStore';
import { useProStore } from '../../state/proStore';
import { colors, spacing } from '../../theme';
import { formatDate, useT } from '../../i18n';
import { exerciseText } from '../../i18n/exercises';

export default function ExerciseDetail() {
  const db = useSQLiteContext();
  const t = useT();
  const { id } = useLocalSearchParams<{ id: string }>();
  const units = useProfileStore((s) => s.profile?.unitSystem ?? 'metric');
  const limitations = useProfileStore((s) => s.profile?.limitations);
  const isPro = useProStore((s) => s.isPro);
  const [exercise, setExercise] = useState<Exercise | null>(null);
  const [sessions, setSessions] = useState<SessionPerformance[]>([]);
  const [range, setRange] = useState<ChartRange>('90d');
  const [now] = useState(() => Date.now());

  useFocusEffect(
    useCallback(() => {
      (async () => {
        setExercise(await exerciseRepository.get(db, id));
        setSessions(await workoutRepository.exerciseSessions(db, id));
      })();
    }, [db, id]),
  );

  if (!exercise) return <Screen><ScreenHeader title={t('exercises.detail.title')} /></Screen>;

  const text = exerciseText(exercise);
  const cardio = isCardio(exercise);
  const weighted = exercise.loadType !== 'assisted' && !cardio;
  const bestSet = sessions
    .flatMap((s) => s.sets)
    .reduce<{ weightKg: number; reps: number } | null>((b, s) => (!b || s.weightKg > b.weightKg || (s.weightKg === b.weightKg && s.reps > b.reps) ? s : b), null);

  const sinceMs = RANGE_DAYS[range] ? now - RANGE_DAYS[range]! * 86400000 : 0;
  const e1rmPoints = sessions
    .map((s) => ({ x: Date.parse(s.date), y: Math.max(0, ...s.sets.map((x) => estimateOneRepMax(x.weightKg, x.reps) ?? 0)) }))
    .filter((p) => p.y > 0 && p.x >= sinceMs)
    .map((p) => ({ x: p.x, y: toDisplayWeight(p.y, units) }))
    .reverse();

  const archive = () =>
    Alert.alert(t('exercises.detail.removeTitle'), t('exercises.detail.removeBody'), [
      { text: t('common.actions.cancel'), style: 'cancel' },
      {
        text: t('common.actions.remove'),
        style: 'destructive',
        onPress: async () => {
          await exerciseRepository.archiveCustom(db, exercise.id);
          router.back();
        },
      },
    ]);

  return (
    <Screen>
      <ScreenHeader title={text.name} subtitle={muscleLabel(exercise.primaryMuscle)} />
      <Card style={{ gap: spacing.sm }}>
        {/* The movement itself, then front and back: the main muscle bright, the helping muscles lighter. */}
        <View style={{ alignItems: 'center' }}>
          <ExerciseMotion
            exercise={exercise}
            size={260}
            animate
            accessibilityLabel={t('exercises.detail.motionA11y', { name: text.name, muscle: muscleLabel(exercise.primaryMuscle) })}
          />
        </View>
        <View style={{ alignItems: 'center', paddingBottom: spacing.sm }}>
          <MuscleMap primary={exercise.primaryMuscle} secondary={exercise.secondaryMuscles} height={130} />
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
          <Pill label={exerciseEquipmentLabel(exercise.equipment)} />
          <Pill label={mechanicLabel(exercise.mechanic)} />
          <Pill label={loadTypeLabel(exercise.loadType)} />
        </View>
        <AppText variant="caption" color={colors.textSecondary}>
          {t('exercises.detail.primary', { muscle: muscleLabel(exercise.primaryMuscle) })}
          {exercise.secondaryMuscles.length
            ? t('exercises.detail.alsoWorks', { muscles: exercise.secondaryMuscles.map((m) => muscleLabel(m)).join(', ') })
            : ''}
        </AppText>
        {text.instructions ? (
          <>
            <Divider />
            <AppText variant="label">{t('exercises.detail.howTo')}</AppText>
            <AppText color={colors.textSecondary}>{text.instructions}</AppText>
          </>
        ) : null}
        {(() => {
          const risky = riskyFor(exercise.id, limitations ?? []);
          return risky.length ? (
            <AppText color={colors.warning} style={{ marginTop: spacing.sm }}>
              {t('exercises.detail.limitationWarning', { areas: risky.map((l) => t(`onboarding.limitations.${l}`)).join(', ') })}
            </AppText>
          ) : null;
        })()}
        {text.safetyNotes ? (
          <>
            <AppText variant="label" style={{ marginTop: spacing.sm }}>
              {t('exercises.detail.safety')}
            </AppText>
            <AppText color={colors.textSecondary}>{text.safetyNotes}</AppText>
          </>
        ) : null}
        <AppText variant="caption" color={colors.muted} style={{ marginTop: spacing.sm }}>
          {t('exercises.detail.guidance')}
        </AppText>
      </Card>

      <SectionHeader title={t('exercises.detail.yourHistory')} subtitle={t('exercises.detail.sessionsLogged', { count: sessions.length })} />
      <Card style={{ gap: spacing.sm }}>
        {sessions.length === 0 ? (
          <AppText color={colors.textSecondary}>{t('exercises.detail.notLogged')}</AppText>
        ) : (
          <>
            {bestSet && weighted ? (
              <Row style={{ justifyContent: 'space-between' }}>
                <AppText color={colors.textSecondary}>{t('exercises.detail.bestSet')}</AppText>
                <AppText variant="bodyStrong">
                  {bestSet.weightKg > 0 ? `${formatWeight(bestSet.weightKg, units)} × ` : ''}
                  {bestSet.reps}
                </AppText>
              </Row>
            ) : null}
            <Divider />
            {sessions.slice(0, 20).map((s, i) => (
              <View key={i} style={{ paddingVertical: 2 }}>
                <AppText variant="caption" color={colors.textSecondary}>
                  {formatDate(s.date, { year: 'numeric', month: 'numeric', day: 'numeric' })}
                </AppText>
                <AppText>
                  {s.sets.map((x) => (cardio ? formatCardioSet(x, units) : x.weightKg > 0 ? `${toDisplayWeight(x.weightKg, units)}×${x.reps}` : `${x.reps}`)).join(',  ')}
                  {exercise.loadType === 'assisted' ? t('exercises.detail.assistance', { unit: weightUnit(units) }) : ''}
                </AppText>
              </View>
            ))}
          </>
        )}
      </Card>

      {weighted ? (
        <>
          <SectionHeader title={t('exercises.detail.e1rmTitle')} subtitle={t('exercises.detail.e1rmSubtitle')} />
          {isPro ? (
            <Card style={{ gap: spacing.md }}>
              <SegmentedControl<ChartRange>
                accessibilityLabel={t('exercises.detail.chartRange')}
                value={range}
                onChange={setRange}
                options={ALL_CHART_RANGES.map((r) => ({ value: r, label: t(`common.chartRanges.${r}`) }))}
              />
              <LineChart points={e1rmPoints} unit={` ${weightUnit(units)}`} accessibilityLabel={t('exercises.detail.e1rmChart')} />
              {e1rmPoints.length >= 3 ? (
                <AppText variant="caption" color={colors.textSecondary}>
                  {t('exercises.detail.trendCaption', {
                    pct: `${e1rmPoints[e1rmPoints.length - 1].y >= e1rmPoints[0].y ? '+' : '−'}${Math.abs(Math.round(((e1rmPoints[e1rmPoints.length - 1].y - e1rmPoints[0].y) / e1rmPoints[0].y) * 100))}`,
                    count: e1rmPoints.length,
                  })}
                </AppText>
              ) : null}
            </Card>
          ) : (
            <ProGate title={t('exercises.detail.proTitle')} description={t('exercises.detail.proDescription')} />
          )}
        </>
      ) : null}

      {exercise.isCustom ? <Button label={t('exercises.detail.removeCustom')} variant="danger" onPress={archive} style={{ marginTop: spacing.xl }} /> : null}
    </Screen>
  );
}
