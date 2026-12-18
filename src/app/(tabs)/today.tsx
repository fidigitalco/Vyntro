import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Pressable, View } from 'react-native';
import { ListRow } from '../../components/common';
import { InsightsCard } from '../../components/InsightsCard';
import { WaterCard } from '../../components/WaterCard';
import { AppText, Button, Card, EmptyState, ProgressBar, Row, Screen, SectionHeader } from '../../components/ui';
import type { Insight } from '../../domain/insights';
import { currentInsights } from '../../services/insightsData';
import { useTourStore } from '../../state/tourStore';
import { weekdayLong } from '../../domain/labels';
import type { Exercise } from '../../domain/models';
import { suggestNext, type ProgressionSuggestion } from '../../domain/progression';
import { energyUnit, formatWeight, toDisplayEnergy, toDisplayWeight, weightUnit } from '../../domain/units';
import { greetingFor, localDay, startOfWeek, weekdayIndex } from '../../lib/dates';
import { confirmCancelWorkout, startForDay } from '../../lib/workoutActions';
import { effectiveTargets } from '../../domain/nutritionTargets';
import { dashboardRepository, type DayNutritionTotals, type WorkoutSummaryRow } from '../../repositories/dashboardRepository';
import { dayProgramRepository, type ProgramExercise } from '../../repositories/dayProgramRepository';
import { planRepository, type PlanDayDetail, type PlanDetail } from '../../repositories/planRepository';
import { workoutRepository } from '../../repositories/workoutRepository';
import { useProfileStore } from '../../state/profileStore';
import { useUnits } from '../../state/units';
import { colors, radius, spacing } from '../../theme';
import { formatDate, formatDay, translate, useT } from '../../i18n';
import { exerciseName } from '../../i18n/exercises';

interface TodayData {
  nutrition: DayNutritionTotals;
  workoutsThisWeek: number;
  lastWorkout: WorkoutSummaryRow | null;
  plan: PlanDetail | null;
  /** What the calendar shows for today (own program → plan day → nothing). */
  todayDay: { name: string; source: string; exercises: ProgramExercise[] } | null;
  nextDay: PlanDayDetail | null;
  doneToday: boolean;
  activeWorkoutId: string | null;
  target: { exercise: Exercise; suggestion: ProgressionSuggestion } | null;
}

/** First exercise of the day that has history → a cautious next target. */
async function nextTarget(db: ReturnType<typeof useSQLiteContext>, day: { exercises: ProgramExercise[] } | null) {
  if (!day) return null;
  for (const pe of day.exercises) {
    const history = await workoutRepository.exerciseSessions(db, pe.exerciseId, { limit: 3 });
    if (history.length) {
      return {
        exercise: pe.exercise,
        suggestion: suggestNext({
          target: { sets: pe.targetSets, repMin: pe.repMin, repMax: pe.repMax },
          loadType: pe.exercise.loadType,
          incrementKg: pe.exercise.weightIncrementKg,
          history,
        }),
      };
    }
  }
  return null;
}

export default function Today() {
  const db = useSQLiteContext();
  const tr = useT();
  const profile = useProfileStore((s) => s.profile);
  const latestWeight = useProfileStore((s) => s.latestWeight);
  const allUnits = useUnits();
  const units = allUnits.weight;
  const [data, setData] = useState<TodayData | null>(null);
  const [insights, setInsights] = useState<Insight[]>([]);

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      (async () => {
        const today = localDay();
        const [nutrition, workoutsThisWeek, lastWorkout, activeId, activeWorkoutId] = await Promise.all([
          dashboardRepository.nutritionTotals(db, today),
          dashboardRepository.completedWorkoutCount(db, startOfWeek().toISOString()),
          dashboardRepository.lastCompletedWorkout(db),
          planRepository.getActivePlanId(db),
          workoutRepository.getActiveId(db),
        ]);
        const plan = activeId ? await planRepository.get(db, activeId) : null;
        const wd = weekdayIndex();
        // Same source of truth as the calendar: own program for today, else the plan day.
        const resolved = await dayProgramRepository.resolve(db, today);
        const todayDay =
          resolved.source === 'none' || resolved.isRest
            ? null
            : {
                name: resolved.name,
                source: resolved.source === 'plan' ? resolved.planName : translate('calendar.ownProgram'),
                exercises: resolved.exercises,
              };
        let nextDay: PlanDayDetail | null = null;
        if (plan && !todayDay) {
          for (let i = 1; i <= 7 && !nextDay; i++) nextDay = plan.days.find((d) => d.weekday === (wd + i) % 7) ?? null;
        }
        const doneToday = !!lastWorkout && localDay(new Date(lastWorkout.startedAt)) === today;
        const target = profile?.progressionEnabled !== false ? await nextTarget(db, todayDay ?? nextDay) : null;
        if (alive) setData({ nutrition, workoutsThisWeek, lastWorkout, plan, todayDay, nextDay, doneToday, activeWorkoutId, target });
        if (profile) currentInsights(db, profile).then((i) => alive && setInsights(i)).catch(() => {});
        if (profile && alive) useTourStore.getState().startIfFirstTime(db).catch(() => {});
      })();
      return () => {
        alive = false;
      };
    }, [db, profile]),
  );

  if (!profile) return null;
  const now = new Date();
  const dateLabel = formatDate(now, { weekday: 'long', month: 'long', day: 'numeric' });
  const t = data?.target?.suggestion;

  return (
    <Screen>
      <Row style={{ marginTop: spacing.sm, justifyContent: 'space-between', alignItems: 'center' }}>
        <View style={{ gap: 2, flex: 1 }}>
          <AppText variant="caption" color={colors.textSecondary}>
            {dateLabel}
          </AppText>
          <AppText variant="title" accessibilityRole="header">
            {profile.name ? `${greetingFor(now)}, ${profile.name}` : greetingFor(now)}
          </AppText>
        </View>
        {/* AI coach: always one tap away in the top corner. */}
        <Pressable
          onPress={() => router.push('/coach')}
          accessibilityRole="button"
          accessibilityLabel={tr('me.ai.title')}
          accessibilityHint={tr('today.aiSubtitle')}
          hitSlop={6}
          style={({ pressed }) => ({
            width: 48,
            height: 48,
            borderRadius: 24,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: colors.primary,
            backgroundColor: pressed ? colors.primaryTint : colors.surface,
          })}
        >
          <Ionicons name="sparkles" size={22} color={colors.primary} />
          <AppText variant="caption" color={colors.primary} style={{ fontSize: 10, lineHeight: 12, fontWeight: '700' }}>
            AI
          </AppText>
        </Pressable>
      </Row>

      <SectionHeader title={tr('today.todaysTraining')} />
      {!data ? null : !data.activeWorkoutId && !data.plan && !data.todayDay ? (
        <Card style={{ gap: spacing.md }}>
          <AppText variant="heading">{tr('today.noPlanTitle')}</AppText>
          <AppText color={colors.textSecondary}>{tr('today.noPlanBody')}</AppText>
          <Button label={tr('today.choosePlan')} onPress={() => router.push('/train')} />
        </Card>
      ) : (
      <Card style={{ gap: spacing.md }}>
        {data?.activeWorkoutId ? (
          <>
            <AppText variant="bodyStrong">{tr('today.inProgress')}</AppText>
            <Button label={tr('today.resumeWorkout')} onPress={() => router.push('/workout')} />
            <Button
              label={tr('workout.cancelWorkout')}
              variant="ghost"
              onPress={() =>
                confirmCancelWorkout(db, data.activeWorkoutId!, () => setData((d) => (d ? { ...d, activeWorkoutId: null } : d)))
              }
            />
          </>
        ) : data.todayDay ? (
          <>
            <View style={{ gap: 2 }}>
              <AppText variant="heading">{data.todayDay.name}</AppText>
              <AppText variant="caption" color={colors.textSecondary}>
                {tr('today.daySummary', {
                  plan: data.todayDay.source,
                  exercises: tr('common.count.exercises', { count: data.todayDay.exercises.length }),
                  sets: tr('common.count.sets', { count: data.todayDay.exercises.reduce((n, e) => n + e.targetSets, 0) }),
                })}
              </AppText>
            </View>
            {data.doneToday ? (
              <AppText color={colors.primary}>{tr('today.alreadyTrained')}</AppText>
            ) : null}
            <Button
              label={data.doneToday ? tr('today.startAgain') : tr('today.startWorkout')}
              variant={data.doneToday ? 'secondary' : 'primary'}
              onPress={() => startForDay(db, localDay())}
              disabled={data.todayDay.exercises.length === 0}
            />
          </>
        ) : (
          <>
            <Row>
              <Ionicons name="bed-outline" size={22} color={colors.secondary} />
              <AppText variant="heading">{tr('today.restDay')}</AppText>
            </Row>
            <AppText color={colors.textSecondary}>
              {data.nextDay && data.nextDay.weekday !== null
                ? tr('today.nextOn', { name: data.nextDay.name, weekday: weekdayLong(data.nextDay.weekday) })
                : tr('today.noSessions')}
            </AppText>
            <Button label={tr('today.trainAnyway')} variant="secondary" onPress={() => router.push('/train')} />
          </>
        )}
      </Card>
      )}

      {t && t.kind !== 'no_history' && data?.target ? (
        <>
          <SectionHeader title={tr('today.nextTarget')} />
          <Card style={{ gap: spacing.sm }}>
            <AppText variant="bodyStrong">{exerciseName(data.target.exercise)}</AppText>
            <AppText variant="metric" color={colors.primary} style={{ fontSize: 22 }}>
              {t.weightKg !== null && t.weightKg > 0 ? `${toDisplayWeight(t.weightKg, units)} ${weightUnit(units)} × ` : ''}
              {t.targetReps.join(', ')}
            </AppText>
            <AppText variant="caption" color={colors.textSecondary}>
              {tr(t.reasonKey, t.reasonParams)}
            </AppText>
            <AppText variant="caption" color={colors.muted}>
              {tr('today.suggestionNote')}
            </AppText>
          </Card>
        </>
      ) : null}

      <SectionHeader title={tr('insights.title')} />
      <InsightsCard insights={insights} units={units} />

      <SectionHeader title={tr('today.thisWeek')} />
      <View style={{ gap: spacing.md }}>
        <Card>
          {data && !data.lastWorkout && !data.workoutsThisWeek ? (
            // Brand-new user: no "0 / 3" scoreboard before the first workout.
            <View style={{ gap: spacing.xs }}>
              <AppText variant="bodyStrong">{tr('today.firstWeekTitle')}</AppText>
              <AppText variant="caption" color={colors.textSecondary}>
                {tr('today.firstWeekBody', { count: profile.daysPerWeek })}
              </AppText>
            </View>
          ) : (
            <>
              <Row style={{ justifyContent: 'space-between', marginBottom: spacing.sm }}>
                <AppText variant="label" color={colors.textSecondary}>
                  {tr('today.workoutsCompleted')}
                </AppText>
                <AppText variant="bodyStrong">
                  {data?.workoutsThisWeek ?? 0} / {profile.daysPerWeek}
                </AppText>
              </Row>
              <ProgressBar value={data?.workoutsThisWeek ?? 0} max={profile.daysPerWeek} label={tr('today.weeklyProgressA11y')} />
            </>
          )}
        </Card>

        <Card>
          <AppText variant="label" color={colors.textSecondary}>
            {tr('today.proteinToday')}
          </AppText>
          {profile.proteinTargetG ? (
            <>
              <Row style={{ alignItems: 'baseline', gap: spacing.xs, marginVertical: spacing.sm }}>
                <AppText variant="metric">
                  {Math.round(data?.nutrition.proteinG ?? 0)}
                  {data?.nutrition.incomplete.includes('protein') ? '+' : ''}
                </AppText>
                <AppText color={colors.textSecondary}>{tr('today.ofTargetGrams', { target: profile.proteinTargetG })}</AppText>
              </Row>
              <ProgressBar value={data?.nutrition.proteinG ?? 0} max={profile.proteinTargetG} label={tr('today.proteinProgress')} />
              <AppText variant="caption" color={colors.textSecondary} style={{ marginTop: spacing.sm }}>
                {data?.nutrition.entries
                  ? tr('today.gramsRemaining', {
                      grams: Math.max(0, Math.round(profile.proteinTargetG - (data?.nutrition.proteinG ?? 0))),
                    })
                  : tr('today.nothingLogged')}
              </AppText>
            </>
          ) : (
            <AppText variant="caption" color={colors.textSecondary} style={{ marginTop: spacing.sm }}>
              {tr('today.noProteinTarget')}
            </AppText>
          )}
          {profile.calorieTarget ? (
            <View style={{ marginTop: spacing.lg, gap: spacing.sm }}>
              <Row style={{ justifyContent: 'space-between' }}>
                <AppText variant="label" color={colors.textSecondary}>
                  {tr('today.calories')}
                </AppText>
                <AppText variant="bodyStrong">
                  {tr('today.caloriesOfTarget', { value: toDisplayEnergy(data?.nutrition.calories ?? 0, allUnits.energy), target: toDisplayEnergy(profile.calorieTarget, allUnits.energy), energyUnit: energyUnit(allUnits.energy) })}
                </AppText>
              </Row>
              <ProgressBar value={data?.nutrition.calories ?? 0} max={profile.calorieTarget} color={colors.secondary} label={tr('today.calorieProgress')} />
            </View>
          ) : null}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={tr('today.macrosA11y')}
            onPress={() => router.push('/nutrition')}
            style={({ pressed }) => ({ flexDirection: 'row', marginTop: spacing.lg, gap: spacing.sm, opacity: pressed ? 0.7 : 1 })}
          >
            <MacroPill label={tr('today.carbs')} value={data?.nutrition.carbsG ?? 0} incomplete={!!data?.nutrition.incomplete.includes('carbs')} target={effectiveTargets(profile).carbsG} unit={tr('common.units.g')} />
            <MacroPill label={tr('today.fat')} value={data?.nutrition.fatG ?? 0} incomplete={!!data?.nutrition.incomplete.includes('fat')} target={effectiveTargets(profile).fatG} unit={tr('common.units.g')} />
          </Pressable>
        </Card>
      </View>

      <View style={{ marginTop: spacing.md }}>
        <WaterCard />
      </View>


      {latestWeight ? (
        <AppText variant="caption" color={colors.muted} style={{ marginTop: spacing.sm }}>
          {tr('today.bodyWeight', {
            weight: formatWeight(latestWeight.weightKg, units),
            when: latestWeight.measuredOn === localDay() ? tr('today.todayLower') : formatDay(latestWeight.measuredOn),
          })}
        </AppText>
      ) : null}

      <SectionHeader title={tr('today.lastWorkout')} />
      <Card>
        {data?.lastWorkout ? (
          <ListRow
            title={data.lastWorkout.name}
            subtitle={tr('today.lastWorkoutSubtitle', {
              date: formatDate(data.lastWorkout.startedAt, { weekday: 'short', month: 'short', day: 'numeric' }),
              sets: tr('common.count.workingSets', { count: data.lastWorkout.completedSets }),
            })}
            onPress={() => router.push({ pathname: '/workout/[id]', params: { id: data.lastWorkout!.id } })}
          />
        ) : (
          <EmptyState title={tr('today.noWorkoutsTitle')} body={tr('today.noWorkoutsBody')} />
        )}
      </Card>
    </Screen>
  );
}

function MacroPill({ label, value, target, unit, incomplete }: { label: string; value: number; target: number | null; unit: string; incomplete?: boolean }) {
  return (
    <View style={{ flex: 1, padding: spacing.sm, borderRadius: radius.md, backgroundColor: colors.elevated, gap: 2 }}>
      <AppText variant="caption" color={colors.textSecondary}>
        {label}
      </AppText>
      <AppText variant="bodyStrong">
        {Math.round(value)}
        {incomplete ? '+' : ''}
        {target ? ` / ${target}` : ''} {unit}
      </AppText>
    </View>
  );
}

