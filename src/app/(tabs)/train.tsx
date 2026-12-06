import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { View } from 'react-native';
import { ListRow, Pill } from '../../components/common';
import { RecommendedPlanCard } from '../../components/RecommendedPlanCard';
import { dayKey, MonthCalendar, type DayMark } from '../../components/MonthCalendar';
import { AppText, Button, Card, Divider, EmptyState, Row, Screen, SectionHeader } from '../../components/ui';
import { weekdayShort } from '../../domain/labels';
import { FREE_PLAN_LIMIT } from '../../domain/pro';
import { localDay } from '../../lib/dates';
import { dayProgramRepository, weekdayOfDay, type ResolvedDay } from '../../repositories/dayProgramRepository';
import { planRepository, type PlanDetail, type PlanSummary } from '../../repositories/planRepository';
import { workoutRepository, type WorkoutHistoryItem } from '../../repositories/workoutRepository';
import { confirmCancelWorkout, startForDay } from '../../lib/workoutActions';
import { useProStore } from '../../state/proStore';
import { colors, spacing } from '../../theme';
import { formatDate, useT } from '../../i18n';
import { exerciseName } from '../../i18n/exercises';

export default function Train() {
  const db = useSQLiteContext();
  const t = useT();
  const isPro = useProStore((s) => s.isPro);
  const [plans, setPlans] = useState<PlanSummary[]>([]);
  const [active, setActive] = useState<PlanDetail | null>(null);
  const [activeWorkoutId, setActiveWorkoutId] = useState<string | null>(null);
  const todayKey = localDay();
  const [selected, setSelected] = useState(todayKey);
  const [ym, setYm] = useState(() => ({ y: new Date().getFullYear(), m: new Date().getMonth() }));
  const [marks, setMarks] = useState<Record<string, DayMark>>({});
  const [monthWorkouts, setMonthWorkouts] = useState<WorkoutHistoryItem[]>([]);
  const [resolved, setResolved] = useState<ResolvedDay | null>(null);

  const load = useCallback(async () => {
    const [list, activeId, wid] = await Promise.all([
      planRepository.list(db),
      planRepository.getActivePlanId(db),
      workoutRepository.getActiveId(db),
    ]);
    const plan = activeId ? await planRepository.get(db, activeId) : null;
    setPlans(list);
    setActive(plan);
    setActiveWorkoutId(wid);

    // Month marks: finished workouts, own programs, plan weekdays.
    const first = dayKey(ym.y, ym.m, 1);
    const last = dayKey(ym.y, ym.m, new Date(ym.y, ym.m + 1, 0).getDate());
    const [done, programs] = await Promise.all([
      workoutRepository.completedBetween(db, new Date(ym.y, ym.m, 1).toISOString(), new Date(ym.y, ym.m + 1, 1).toISOString()),
      dayProgramRepository.inRange(db, first, last),
    ]);
    const planWeekdays = new Set((plan?.days ?? []).filter((d) => d.weekday !== null && d.exercises.length).map((d) => d.weekday));
    const next: Record<string, DayMark> = {};
    const days = new Date(ym.y, ym.m + 1, 0).getDate();
    for (let d = 1; d <= days; d++) {
      const k = dayKey(ym.y, ym.m, d);
      if (planWeekdays.has(weekdayOfDay(k))) next[k] = { planned: true };
    }
    for (const p of programs) next[p.day] = p.isRest ? { rest: true } : { planned: p.exercises > 0 };
    for (const w of done) next[localDay(new Date(w.startedAt))] = { ...next[localDay(new Date(w.startedAt))], done: true };
    // Planned days in the past without a workout are "missed" — only since the plan existed.
    const todayK = localDay();
    const since = plan ? localDay(new Date(plan.createdAt)) : todayK;
    for (const [k, m] of Object.entries(next)) {
      if (k < todayK && m.planned && !m.done && !m.rest && (k >= since || programs.some((p) => p.day === k))) next[k] = { ...m, missed: true };
    }
    setMarks(next);
    setMonthWorkouts(done);
  }, [db, ym]);

  const loadDay = useCallback(async () => {
    setResolved(await dayProgramRepository.resolve(db, selected));
  }, [db, selected]);

  useFocusEffect(
    useCallback(() => {
      load();
      loadDay();
    }, [load, loadDay]),
  );

  const canCreate = isPro || plans.length < FREE_PLAN_LIMIT;
  const dayWorkouts = monthWorkouts.filter((w) => localDay(new Date(w.startedAt)) === selected);
  const isToday = selected === todayKey;
  const isPast = selected < todayKey;
  const openProgram = () => router.push({ pathname: '/program/[day]', params: { day: selected } });
  const selectDay = (k: string) => setSelected(k);

  const createBlank = async () => {
    if (!canCreate) return router.push('/pro');
    const id = await planRepository.createBlank(db, t('defaults.planName'));
    router.push({ pathname: '/plans/[id]', params: { id } });
  };

  return (
    <Screen>
      <AppText variant="title" accessibilityRole="header" style={{ marginTop: spacing.sm }}>
        {t('train.title')}
      </AppText>

      {activeWorkoutId ? (
        <Card elevated style={{ marginTop: spacing.lg, borderColor: colors.primary, gap: spacing.sm }}>
          <AppText variant="bodyStrong">{t('train.inProgress')}</AppText>
          <AppText variant="caption" color={colors.textSecondary}>
            {t('train.savedAsYouGo')}
          </AppText>
          <Button label={t('train.resume')} onPress={() => router.push('/workout')} />
          <Button label={t('workout.cancelWorkout')} variant="ghost" onPress={() => confirmCancelWorkout(db, activeWorkoutId, () => setActiveWorkoutId(null))} />
        </Card>
      ) : null}

      <Card style={{ marginTop: spacing.lg }}>
        <MonthCalendar
          year={ym.y}
          month={ym.m}
          selected={selected}
          today={todayKey}
          marks={marks}
          onSelect={selectDay}
          onMonthChange={(y, m) => setYm({ y, m })}
        />
      </Card>

      <SectionHeader
        title={formatDate(new Date(`${selected}T12:00:00`), { weekday: 'long', month: 'long', day: 'numeric' })}
        subtitle={isToday ? t('calendar.today') : undefined}
      />
      <Card style={{ gap: spacing.md }}>
        {dayWorkouts.map((w) => (
          <ListRow
            key={w.id}
            icon="checkmark-circle"
            title={w.name}
            subtitle={`${t('calendar.completed')} · ${t('common.count.workingSets', { count: w.workingSets })}`}
            onPress={() => router.push({ pathname: '/workout/[id]', params: { id: w.id } })}
          />
        ))}

        {!resolved ? null : resolved.isRest ? (
          <View style={{ gap: 2 }}>
            <AppText variant="heading">{t('calendar.restDay')}</AppText>
            <AppText color={colors.textSecondary}>{t('calendar.restDayBody')}</AppText>
          </View>
        ) : resolved.exercises.length ? (
          <View style={{ gap: spacing.sm }}>
            <View style={{ gap: 2 }}>
              <AppText variant="heading">{resolved.name}</AppText>
              <AppText variant="caption" color={colors.textSecondary}>
                {resolved.source === 'plan' ? t('calendar.fromPlan', { plan: resolved.planName }) : t('calendar.ownProgram')}
              </AppText>
            </View>
            {resolved.source === 'custom' && resolved.program.notes ? (
              <AppText color={colors.textSecondary}>{resolved.program.notes}</AppText>
            ) : null}
            {resolved.exercises.map((e) => (
              <Row key={e.id} style={{ justifyContent: 'space-between' }}>
                <AppText style={{ flex: 1 }}>{exerciseName(e.exercise)}</AppText>
                <AppText color={colors.textSecondary}>{t('calendar.exerciseLine', { sets: e.targetSets, repMin: e.repMin, repMax: e.repMax })}</AppText>
              </Row>
            ))}
          </View>
        ) : dayWorkouts.length === 0 ? (
          <EmptyState title={t('calendar.emptyTitle')} body={t('calendar.emptyBody')} />
        ) : null}

        <Divider />
        <Button
          label={resolved && (resolved.source !== 'none') ? t('calendar.editProgram') : t('calendar.writeProgram')}
          variant={isToday && resolved?.exercises.length ? 'secondary' : 'primary'}
          onPress={openProgram}
        />
        {isToday && !activeWorkoutId ? (
          resolved?.exercises.length ? (
            <Button label={t('calendar.startNow')} onPress={() => startForDay(db, selected)} />
          ) : (
            <Button label={t('calendar.startEmpty')} variant="ghost" onPress={() => startForDay(db, selected)} />
          )
        ) : null}
        {marks[selected]?.missed ? <AppText color={colors.warning}>{t('calendar.missedHint')}</AppText> : null}
        {!isToday ? (
          <AppText variant="caption" color={colors.muted}>
            {isPast ? t('calendar.pastHint') : t('calendar.futureHint')}
          </AppText>
        ) : null}
        {!isToday ? <Button label={t('calendar.goToToday')} variant="ghost" onPress={() => {
          const n = new Date();
          setYm({ y: n.getFullYear(), m: n.getMonth() });
          setSelected(todayKey);
        }} /> : null}
      </Card>

      {!active ? (
        <>
          <SectionHeader title={t('plans.recommend.title')} />
          <RecommendedPlanCard onAdopted={() => {
            load();
            loadDay();
          }} />
        </>
      ) : null}

      <SectionHeader title={t('train.myPlans')} subtitle={isPro ? undefined : t('train.freeCount', { count: plans.length, limit: FREE_PLAN_LIMIT })} />
      <Card>
        {plans.length === 0 ? (
          <AppText color={colors.textSecondary}>{t('train.noPlans')}</AppText>
        ) : (
          plans.map((p) => (
            <ListRow
              key={p.id}
              title={p.name}
              subtitle={
                active?.id === p.id
                  ? `${t('train.planCurrent', { days: t('common.count.days', { count: p.dayCount }) })} · ${active.days
                      .filter((d) => d.weekday !== null)
                      .map((d) => weekdayShort(d.weekday!))
                      .join(', ')}`
                  : t('common.count.days', { count: p.dayCount })
              }
              right={active?.id === p.id ? <Pill label={t('plans.editor.current')} color={colors.primary} /> : undefined}
              onPress={() => router.push({ pathname: '/plans/[id]', params: { id: p.id } })}
            />
          ))
        )}
        <Divider />
        <Row style={{ gap: spacing.sm }}>
          <Button label={t('train.starterPlans')} variant="secondary" onPress={() => router.push('/plans/templates')} style={{ flex: 1 }} />
          <Button label={canCreate ? t('train.newPlan') : t('train.newPlanPro')} variant="secondary" onPress={createBlank} style={{ flex: 1 }} />
        </Row>
      </Card>

      <SectionHeader title={t('train.libraryHistory')} />
      <Card>
        <ListRow icon="list" title={t('train.exerciseLibrary')} subtitle={t('train.exerciseLibrarySub')} onPress={() => router.push('/exercises')} />
        <ListRow icon="time" title={t('train.workoutHistory')} subtitle={t('train.workoutHistorySub')} onPress={() => router.push('/history')} />
      </Card>
    </Screen>
  );
}
