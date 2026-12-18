import { Ionicons } from '@expo/vector-icons';
import { analytics } from '../../services/analytics';
import * as Haptics from 'expo-haptics';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useRef, useState, type ComponentRef } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconButton } from '../../components/common';
import { AppText, Button, Card, Field, Row } from '../../components/ui';
import { muscleLabel } from '../../domain/labels';
import type { WorkoutSet } from '../../domain/models';
import { suggestNext, type ProgressionSuggestion, type SessionPerformance } from '../../domain/progression';
import { fromDisplayWeight, parseDecimal, toDisplayWeight, weightUnit, type Units } from '../../domain/units';
import { workoutRepository, type WorkoutDetail, type WorkoutExerciseDetail } from '../../repositories/workoutRepository';
import { healthActivity, onWorkoutCompleted } from '../../services/healthSync';
import { useProfileStore } from '../../state/profileStore';
import { useUnits } from '../../state/units';
import { usePrefsStore } from '../../state/prefsStore';
import { useRestTimer } from '../../state/restTimer';
import { distanceUnit, formatSet, fromDisplayDistance, isCardio, isTimed, toDisplayDistance } from '../../domain/cardio';
import { ExerciseMotion } from '../../components/ExerciseMotion';
import { colors, radius, spacing, TOUCH_TARGET } from '../../theme';
import { errorText, useT } from '../../i18n';
import { exerciseName } from '../../i18n/exercises';

interface ExerciseInsight {
  previous: SessionPerformance | null;
  suggestion: ProgressionSuggestion | null;
}

export default function ActiveWorkout() {
  const db = useSQLiteContext();
  const t = useT();
  const profile = useProfileStore((s) => s.profile);
  const units = useUnits();
  const [detail, setDetail] = useState<WorkoutDetail | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [insights, setInsights] = useState<Record<string, ExerciseInsight>>({});
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());
  const [version, setVersion] = useState(0);
  const startRest = useRestTimer((s) => s.start);
  const stopRest = useRestTimer((s) => s.stop);
  const showRpe = usePrefsStore((s) => s.showRpe);
  const keepAwake = usePrefsStore((s) => s.keepAwake);

  // Keep the screen on while logging (Profile → Settings).
  useEffect(() => {
    if (!keepAwake) return;
    const tag = 'active-workout';
    activateKeepAwakeAsync(tag).catch(() => {});
    return () => {
      deactivateKeepAwake(tag).catch(() => {});
    };
  }, [keepAwake]);

  const reload = useCallback(async () => {
    const id = await workoutRepository.getActiveId(db);
    const d = id ? await workoutRepository.get(db, id) : null;
    setDetail(d);
    setLoaded(true);
    return d;
  }, [db]);

  // History-derived insights only need recomputing when the exercise list changes.
  const exerciseKey = detail?.exercises.map((e) => e.id).join(',') ?? '';
  useEffect(() => {
    if (!detail) return;
    let alive = true;
    (async () => {
      const next: Record<string, ExerciseInsight> = {};
      for (const we of detail.exercises) {
        const history = await workoutRepository.exerciseSessions(db, we.exerciseId, { excludeWorkoutId: detail.workout.id, limit: 3 });
        next[we.id] = {
          previous: history[0] ?? null,
          suggestion:
            profile?.progressionEnabled !== false
              ? suggestNext({
                  target: { sets: we.targetSets, repMin: we.repMin, repMax: we.repMax },
                  loadType: we.exercise.loadType,
                  incrementKg: we.exercise.weightIncrementKg,
                  history,
                })
              : null,
        };
      }
      if (alive) setInsights(next);
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- recompute only when exercises change
  }, [db, exerciseKey, profile?.progressionEnabled]);

  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload]),
  );

  const act = async (fn: () => Promise<unknown>) => { // i18n-ignore
    try {
      await fn();
      await reload();
    } catch (e) {
      Alert.alert(t('common.status.couldNotSave'), errorText(e, t));
    }
  };

  if (!loaded) return <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} />;

  if (!detail) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg, padding: spacing.lg, gap: spacing.lg }}>
        <AppText variant="title">{t('workout.noneInProgress')}</AppText>
        <Button label={t('common.actions.back')} onPress={() => router.back()} />
      </SafeAreaView>
    );
  }

  const { workout, exercises } = detail;
  const doneSets = exercises.reduce((n, e) => n + e.sets.filter((s) => s.completed).length, 0);

  const cancelWorkout = async () => {
    await workoutRepository.discard(db, workout.id);
    stopRest();
    if (router.canGoBack()) router.back();
    else router.replace('/today');
  };

  const finish = () => {
    // Nothing checked off: there is nothing to save, so offer to cancel instead of an error.
    if (doneSets === 0) {
      return Alert.alert(t('workout.nothingDoneTitle'), t('workout.nothingDoneBody'), [
        { text: t('workout.keepGoing'), style: 'cancel' },
        { text: t('workout.cancelWorkout'), style: 'destructive', onPress: cancelWorkout },
      ]);
    }
    const pending = exercises.reduce((n, e) => n + e.sets.filter((s) => !s.completed).length, 0);
    Alert.alert(
      t('workout.finishTitle'),
      pending > 0 ? t('workout.finishPending', { count: pending }) : t('workout.finishBody'),
      [
        { text: t('workout.keepGoing'), style: 'cancel' },
        {
          text: t('common.actions.finish'),
          onPress: async () => {
            try {
              await workoutRepository.complete(db, workout.id);
              analytics.track('workout_finished', { exercises: exercises.length, sets: doneSets });
              stopRest();
              const done = await workoutRepository.get(db, workout.id);
              if (done) onWorkoutCompleted(db, done.workout.startedAt, done.workout.endedAt, healthActivity(done.exercises));
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
              router.replace({ pathname: '/workout/[id]', params: { id: workout.id, fresh: '1' } });
            } catch (e) {
              Alert.alert(t('workout.cantFinish'), errorText(e, t));
            }
          },
        },
      ],
    );
  };

  const discard = () =>
    Alert.alert(t('workout.discardTitle'), t('workout.discardBody'), [
      { text: t('workout.keepGoing'), style: 'cancel' },
      {
        text: t('workout.discard'),
        style: 'destructive',
        onPress: cancelWorkout,
      },
    ]);

  /** Back: with no set done yet, ask whether to cancel the workout or keep it for later. */
  const leave = () => {
    if (doneSets > 0) return router.back();
    Alert.alert(t('workout.leaveTitle'), t('workout.leaveBody'), [
      { text: t('workout.keepGoing'), style: 'cancel' },
      { text: t('workout.keepForLater'), onPress: () => router.back() },
      { text: t('workout.cancelWorkout'), style: 'destructive', onPress: cancelWorkout },
    ]);
  };

  const applySuggestion = (we: WorkoutExerciseDetail, s: ProgressionSuggestion) =>
    act(async () => {
      const open = we.sets.filter((x) => !x.completed);
      for (let i = 0; i < open.length; i++) {
        await workoutRepository.updateSet(db, open[i].id, {
          weightKg: s.weightKg ?? open[i].weightKg,
          reps: s.targetReps[i] ?? s.targetReps[s.targetReps.length - 1] ?? 0,
        });
      }
      setDismissed(new Set(dismissed).add(we.id));
      setVersion((v) => v + 1);
    });

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md, paddingVertical: spacing.sm, gap: spacing.sm }}>
          <IconButton icon="chevron-back" label={t('workout.minimise')} onPress={leave} size={26} />
          <View style={{ flex: 1 }}>
            <AppText variant="heading" numberOfLines={1}>
              {workout.name}
            </AppText>
            <Elapsed since={workout.startedAt} doneSets={doneSets} />
          </View>
          <Button label={t('common.actions.finish')} onPress={finish} style={{ minHeight: 40, paddingHorizontal: spacing.lg }} />
        </View>

        <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl }} keyboardShouldPersistTaps="handled">
          {exercises.length === 0 ? (
            <Card>
              <AppText color={colors.textSecondary}>{t('workout.addFirst')}</AppText>
            </Card>
          ) : null}

          {exercises.map((we, idx) => (
            <ExerciseCard
              key={we.id}
              we={we}
              index={idx}
              count={exercises.length}
              units={units}
              insight={insights[we.id]}
              showRpe={showRpe}
              showSuggestion={!dismissed.has(we.id)}
              version={version}
              onApply={(s) => applySuggestion(we, s)}
              onDismiss={() => setDismissed(new Set(dismissed).add(we.id))}
              act={act}
              onCompleted={() => (isCardio(we.exercise) ? null : startRest(we.restSeconds))}
            />
          ))}

          <Button
            label={t('workout.addExercise')}
            variant="secondary"
            onPress={() => router.push({ pathname: '/exercises', params: { pickFor: 'workout', targetId: workout.id } })}
          />
          <WorkoutNotes key={workout.id} workoutId={workout.id} initial={workout.notes} />
          <Button label={t('workout.discardWorkout')} variant="ghost" onPress={discard} />
        </ScrollView>

        <RestTimerBar />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Elapsed({ since, doneSets }: { since: string; doneSets: number }) {
  const t = useT();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const s = Math.max(0, Math.floor((now - Date.parse(since)) / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const time = h > 0 ? `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}` : `${m}:${String(sec).padStart(2, '0')}`;
  return (
    <AppText variant="caption" color={colors.textSecondary}>
      {t('workout.setsDone', { time, count: doneSets })}
    </AppText>
  );
}

function ExerciseCard({
  we,
  index,
  count,
  units,
  insight,
  showRpe,
  showSuggestion,
  version,
  onApply,
  onDismiss,
  act,
  onCompleted,
}: {
  we: WorkoutExerciseDetail;
  index: number;
  count: number;
  units: Units;
  insight?: ExerciseInsight;
  showRpe: boolean;
  showSuggestion: boolean;
  version: number;
  onApply: (s: ProgressionSuggestion) => void;
  onDismiss: () => void;
  act: (fn: () => Promise<unknown>) => Promise<void>; // i18n-ignore
  onCompleted: () => void;
}) {
  const db = useSQLiteContext();
  const t = useT();
  const u = weightUnit(units.weight);
  const name = exerciseName(we.exercise);
  const s = insight?.suggestion;
  const cardio = isCardio(we.exercise);
  const timed = isTimed(we.exercise);
  const showLoad = cardio || we.exercise.loadType !== 'bodyweight' || we.sets.some((x) => x.weightKg > 0);
  const loadLabel = cardio
    ? distanceUnit(units.distance)
    : we.exercise.loadType === 'assisted' ? t('workout.assistUnit', { unit: u }) : we.exercise.loadType === 'bodyweight' ? t('workout.plusUnit', { unit: u }) : u;

  const menu = () =>
    Alert.alert(name, undefined, [
      ...(index > 0 ? [{ text: t('common.actions.moveUp'), onPress: () => act(() => workoutRepository.moveExercise(db, we.id, -1)) }] : []),
      ...(index < count - 1 ? [{ text: t('common.actions.moveDown'), onPress: () => act(() => workoutRepository.moveExercise(db, we.id, 1)) }] : []),
      { text: t('workout.exerciseDetails'), onPress: () => router.push({ pathname: '/exercises/[id]', params: { id: we.exerciseId } }) },
      { text: t('workout.removeFromWorkout'), style: 'destructive' as const, onPress: () => act(() => workoutRepository.removeExercise(db, we.id)) },
      { text: t('common.actions.cancel'), style: 'cancel' as const },
    ]);

  const fmtSet = (w: number, r: number) =>
    formatSet(we.exercise, { weightKg: w, reps: r }, units);

  return (
    <Card style={{ gap: spacing.md }}>
      <Row style={{ alignItems: 'flex-start', gap: spacing.md }}>
        <ExerciseMotion exercise={we.exercise} size={72} animate />
        <View style={{ flex: 1, gap: 2 }}>
          <AppText variant="heading">{name}</AppText>
          <AppText variant="caption" color={colors.textSecondary}>
            {cardio
              ? t('workout.cardioTarget', { min: we.repMin, max: we.repMax, muscle: muscleLabel(we.exercise.primaryMuscle) })
              : timed
                ? t('workout.timedTarget', { sets: we.targetSets, min: we.repMin, max: we.repMax, rest: we.restSeconds, muscle: muscleLabel(we.exercise.primaryMuscle) })
                : t('workout.targetLine', {
                  sets: we.targetSets,
                  repMin: we.repMin,
                  repMax: we.repMax,
                  rest: we.restSeconds,
                  muscle: muscleLabel(we.exercise.primaryMuscle),
                })}
          </AppText>
          {insight?.previous ? (
            <AppText variant="caption" color={colors.muted}>
              {t('workout.lastTime', { sets: insight.previous.sets.map((x) => fmtSet(x.weightKg, x.reps)).join(', ') })}
            </AppText>
          ) : null}
        </View>
        <IconButton icon="ellipsis-horizontal" label={t('workout.options', { name })} onPress={menu} />
      </Row>

      {s && showSuggestion && s.kind !== 'no_history' ? (
        <View style={{ backgroundColor: colors.primaryTint, borderRadius: radius.md, padding: spacing.md, gap: spacing.sm }}>
          <Row style={{ gap: spacing.sm }}>
            <Ionicons
              name={s.kind === 'increase_load' ? 'trending-up' : s.kind === 'reduce_load' ? 'trending-down' : 'repeat'}
              size={18}
              color={colors.primary}
            />
            <AppText variant="bodyStrong" color={colors.primary} style={{ flex: 1 }}>
              {t('workout.nextTarget', {
                target:
                  (s.weightKg !== null && (s.weightKg > 0 || we.exercise.loadType === 'weighted')
                    ? t('workout.targetLoad', { weight: toDisplayWeight(s.weightKg, units.weight), unit: u })
                    : '') + s.targetReps.join(', '),
              })}
            </AppText>
          </Row>
          <AppText variant="caption" color={colors.textSecondary}>
            {t(s.reasonKey, s.reasonParams)}
          </AppText>
          <Row style={{ gap: spacing.sm }}>
            <Button label={t('workout.useTarget')} onPress={() => onApply(s)} style={{ flex: 1, minHeight: 40 }} />
            <Button label={t('common.actions.notNow')} variant="ghost" onPress={onDismiss} style={{ flex: 1, minHeight: 40 }} />
          </Row>
        </View>
      ) : null}

      <View style={{ flexDirection: 'row', paddingHorizontal: 2 }}>
        <AppText variant="caption" color={colors.muted} style={{ width: 40 }}>
          {t('workout.colSet')}
        </AppText>
        {showLoad ? (
          <AppText variant="caption" color={colors.muted} style={{ flex: 1.2, textAlign: 'center' }}>
            {loadLabel.toUpperCase()}
          </AppText>
        ) : null}
        <AppText variant="caption" color={colors.muted} style={{ flex: 1, textAlign: 'center' }}>
          {cardio ? t('workout.colMinutes') : timed ? t('workout.colSeconds') : t('workout.colReps')}
        </AppText>
        {showRpe ? (
          <AppText variant="caption" color={colors.muted} style={{ flex: 0.8, textAlign: 'center' }}>
            {t('workout.colRpe')}
          </AppText>
        ) : null}
        <View style={{ width: TOUCH_TARGET }} />
      </View>

      {we.sets.map((set) => (
        <SetRow
          key={`${set.id}-${version}`}
          set={set}
          units={units}
          cardio={cardio}
          timed={timed}
          showLoad={showLoad}
          showRpe={showRpe}
          // Same set last time (or its last set): its weight is filled in, its reps are the hint.
          prev={insight?.previous?.sets[set.setIndex] ?? insight?.previous?.sets.at(-1) ?? null}
          placeholderReps={cardio ? String(we.repMin) : `${we.repMin}–${we.repMax}`}
          act={act}
          onCompleted={onCompleted}
        />
      ))}

      <Row style={{ gap: spacing.sm }}>
        <Button label={t('workout.addSet')} variant="secondary" onPress={() => act(() => workoutRepository.addSet(db, we.id))} style={{ flex: 1, minHeight: 44 }} />
        {/* A set you won't do: remove the last unchecked one. */}
        {(() => {
          const open = [...we.sets].reverse().find((x) => !x.completed);
          return open && we.sets.length > 1 ? (
            <Button label={t('workout.removeSet')} variant="ghost" onPress={() => act(() => workoutRepository.deleteSet(db, open.id))} style={{ flex: 1, minHeight: 44 }} />
          ) : null;
        })()}
        {!showLoad ? (
          <Button
            label={t('workout.addLoad', { unit: u })}
            variant="ghost"
            onPress={() => act(() => workoutRepository.updateSet(db, we.sets[0].id, { weightKg: fromDisplayWeight(units.weight === 'kg' ? 2.5 : 5, units.weight) }))}
            style={{ flex: 1, minHeight: 44 }}
          />
        ) : null}
      </Row>
    </Card>
  );
}

function SetRow({
  set,
  units,
  cardio,
  timed,
  showLoad,
  showRpe,
  prev,
  placeholderReps,
  act,
  onCompleted,
}: {
  set: WorkoutSet;
  units: Units;
  /** Cardio: the load field is distance (km/mi), reps are minutes. */
  cardio: boolean;
  /** Hold: reps are seconds. */
  timed: boolean;
  showLoad: boolean;
  showRpe: boolean;
  prev: { weightKg: number; reps: number } | null;
  placeholderReps: string;
  act: (fn: () => Promise<unknown>) => Promise<void>; // i18n-ignore
  onCompleted: () => void;
}) {
  const db = useSQLiteContext();
  const t = useT();
  const n = set.setIndex + 1;
  const toDisp = (kg: number) => (cardio ? toDisplayDistance(kg, units.distance) : toDisplayWeight(kg, units.weight));
  const fromDisp = (v: number) => (cardio ? fromDisplayDistance(v, units.distance) : fromDisplayWeight(v, units.weight));
  const prevWeight = prev && prev.weightKg > 0 ? String(toDisp(prev.weightKg)) : '';
  // null = not typed yet: show last time's weight (it loads a moment after the screen opens).
  const [typedW, setW] = useState<string | null>(set.weightKg > 0 ? String(toDisp(set.weightKg)) : null);
  const w = typedW ?? (set.completed ? '' : prevWeight);
  const [r, setR] = useState(set.reps > 0 ? String(set.reps) : '');
  const [rpe, setRpe] = useState(set.rpe !== null ? String(set.rpe) : '');
  const repsRef = useRef<ComponentRef<typeof TextInput>>(null);

  const parsed = () => {
    const weight = w.trim() === '' ? 0 : parseDecimal(w, { min: 0, max: cardio ? (units.distance === 'km' ? 1000 : 600) : units.weight === 'kg' ? 1000 : 2200 });
    const reps = r.trim() === '' ? null : parseDecimal(r, { min: 0, max: 1000 });
    const rpeVal = rpe.trim() === '' ? null : parseDecimal(rpe, { min: 1, max: 10 });
    return { weight, reps, rpeVal, rpeInvalid: rpe.trim() !== '' && rpeVal === null };
  };

  /** Persist on blur so an app close never loses typed values. */
  const save = () => {
    const p = parsed();
    if (p.weight === null || p.rpeInvalid) return;
    act(() =>
      workoutRepository.updateSet(db, set.id, {
        weightKg: fromDisp(p.weight!),
        reps: p.reps !== null ? Math.round(p.reps) : 0,
        rpe: p.rpeVal,
      }),
    );
  };

  const toggle = () => {
    if (set.completed) {
      act(() => workoutRepository.updateSet(db, set.id, { completed: false }));
      return;
    }
    const p = parsed();
    if (p.weight === null) return Alert.alert(t('workout.checkWeight'), t('workout.enterNumber'));
    if (p.reps === null || p.reps < 1)
      return cardio
        ? Alert.alert(t('workout.addMinutes'), t('workout.addMinutesBody'))
        : timed
          ? Alert.alert(t('workout.addSeconds'), t('workout.addSecondsBody'))
          : Alert.alert(t('workout.addReps'), t('workout.addRepsBody'));
    if (p.rpeInvalid) return Alert.alert(t('workout.checkRpe'), t('workout.checkRpeBody'));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    act(async () => {
      await workoutRepository.updateSet(db, set.id, {
        weightKg: fromDisp(p.weight!),
        reps: Math.round(p.reps!),
        rpe: p.rpeVal,
        completed: true,
      });
      if (!set.isWarmup) onCompleted();
    });
  };

  const setMenu = () =>
    Alert.alert(t('workout.setN', { n }), undefined, [
      {
        text: set.isWarmup ? t('workout.markWorking') : t('workout.markWarmup'),
        onPress: () => act(() => workoutRepository.updateSet(db, set.id, { isWarmup: !set.isWarmup })),
      },
      { text: t('workout.deleteSet'), style: 'destructive', onPress: () => act(() => workoutRepository.deleteSet(db, set.id)) },
      { text: t('common.actions.cancel'), style: 'cancel' },
    ]);

  const inputStyle = {
    flex: 1,
    minHeight: 44,
    marginHorizontal: 3,
    borderRadius: radius.sm,
    backgroundColor: set.completed ? 'transparent' : colors.elevated,
    color: colors.text,
    fontSize: 17,
    fontWeight: '600' as const,
    textAlign: 'center' as const,
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: radius.sm,
        backgroundColor: set.completed ? colors.primaryTint : 'transparent',
        paddingVertical: 2,
      }}
    >
      <Pressable
        onPress={setMenu}
        accessibilityRole="button"
        accessibilityLabel={set.isWarmup ? t('workout.setWarmupOptions', { n }) : t('workout.setOptions', { n })}
        style={{ width: 40, height: 44, justifyContent: 'center' }}
      >
        <AppText variant="bodyStrong" color={set.isWarmup ? colors.warning : colors.textSecondary}>
          {set.isWarmup ? t('workout.warmupShort') : n}
        </AppText>
      </Pressable>
      {showLoad ? (
        <TextInput
          value={w}
          onChangeText={setW}
          onBlur={save}
          keyboardType="decimal-pad"
          selectTextOnFocus
          editable={!set.completed}
          accessibilityLabel={cardio ? t('workout.setDistance', { n, unit: distanceUnit(units.distance) }) : t('workout.setWeight', { n, unit: weightUnit(units.weight) })}
          returnKeyType="next"
          onSubmitEditing={() => repsRef.current?.focus()}
          style={[inputStyle, { flex: 1.2 }]}
          placeholder="0"
          placeholderTextColor={colors.muted}
        />
      ) : null}
      <TextInput
        ref={repsRef}
        value={r}
        onChangeText={setR}
        onBlur={save}
        keyboardType="number-pad"
        selectTextOnFocus
        editable={!set.completed}
        accessibilityLabel={cardio ? t('workout.setMinutes', { n }) : timed ? t('workout.setSeconds', { n }) : t('workout.setReps', { n })}
        placeholder={prev && prev.reps > 0 ? String(prev.reps) : placeholderReps}
        placeholderTextColor={colors.muted}
        style={inputStyle}
      />
      {showRpe ? <TextInput
        value={rpe}
        onChangeText={setRpe}
        onBlur={save}
        keyboardType="decimal-pad"
        selectTextOnFocus
        editable={!set.completed}
        accessibilityLabel={t('workout.setRpe', { n })}
        placeholder="–"
        placeholderTextColor={colors.muted}
        style={[inputStyle, { flex: 0.8, fontSize: 15 }]}
      /> : null}
      <Pressable
        onPress={toggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: set.completed }}
        accessibilityLabel={set.completed ? t('workout.markNotDone', { n }) : t('workout.markDone', { n })}
        style={{ width: TOUCH_TARGET, height: TOUCH_TARGET, alignItems: 'center', justifyContent: 'center' }}
      >
        <View
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            borderWidth: 2,
            borderColor: set.completed ? colors.primary : colors.muted,
            backgroundColor: set.completed ? colors.primary : 'transparent',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {set.completed ? <Ionicons name="checkmark" size={20} color={colors.onPrimary} /> : null}
        </View>
      </Pressable>
    </View>
  );
}

/** Free-text notes for the session; saved when the field loses focus. */
function WorkoutNotes({ workoutId, initial }: { workoutId: string; initial: string }) {
  const db = useSQLiteContext();
  const t = useT();
  const [text, setText] = useState(initial);
  return (
    <Field
      label={t('workout.notes')}
      placeholder={t('workout.notesPlaceholder')}
      value={text}
      onChangeText={setText}
      onBlur={() => workoutRepository.setNotes(db, workoutId, text).catch(() => {})}
      multiline
      maxLength={1000}
    />
  );
}

function RestTimerBar() {
  const t = useT();
  const { endsAt, total, adjust, stop } = useRestTimer();
  const [now, setNow] = useState(() => Date.now());
  const fired = useRef(false);

  useEffect(() => {
    if (!endsAt) return;
    fired.current = false;
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, [endsAt]);

  const remaining = endsAt ? Math.max(0, Math.ceil((endsAt - now) / 1000)) : 0;

  useEffect(() => {
    if (endsAt && remaining === 0 && !fired.current) {
      fired.current = true;
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      const timer = setTimeout(stop, 1500);
      return () => clearTimeout(timer);
    }
  }, [endsAt, remaining, stop]);

  if (!endsAt) return null;
  const pct = total > 0 ? Math.min(1, Math.max(0, remaining / total)) : 0;
  const mm = Math.floor(remaining / 60);
  const ss = String(remaining % 60).padStart(2, '0');

  // A slim ribbon below the list (not over it), so the set table is never covered.
  return (
    <View
      style={{
        marginHorizontal: spacing.md,
        marginBottom: spacing.xs,
        backgroundColor: colors.elevated,
        borderRadius: radius.md,
        borderWidth: 1.5,
        borderColor: colors.primary,
        overflow: 'hidden',
      }}
      accessibilityLiveRegion="polite"
    >
      <View style={{ height: 5, backgroundColor: colors.divider }}>
        <View style={{ width: `${pct * 100}%`, height: '100%', backgroundColor: colors.primary }} />
      </View>
      <Row style={{ justifyContent: 'space-between', paddingLeft: spacing.md, paddingRight: spacing.xs, minHeight: 60 }}>
        <Row style={{ gap: spacing.sm, flexShrink: 1 }}>
          <Ionicons name="timer-outline" size={24} color={colors.primary} />
          <View style={{ flexShrink: 1 }}>
            <AppText variant="caption" color={colors.textSecondary} numberOfLines={1}>
              {remaining === 0 ? t('workout.restFinished') : t('workout.restUntilNext')}
            </AppText>
            <Row style={{ gap: 6, alignItems: 'baseline' }}>
              <AppText
                variant="bodyStrong"
                color={colors.primary}
                style={{ fontSize: 28, lineHeight: 32, fontVariant: ['tabular-nums'] }}
                accessibilityLabel={t('workout.restLeft', { minutes: mm, seconds: ss })}
              >
                {mm}:{ss}
              </AppText>
              {/* The full rest for this exercise, so it's clear how long the break is. */}
              <AppText variant="caption" color={colors.muted} style={{ fontVariant: ['tabular-nums'] }}>
                / {Math.floor(total / 60)}:{String(Math.round(total) % 60).padStart(2, '0')}
              </AppText>
            </Row>
          </View>
        </Row>
        <Row style={{ gap: 0 }}>
          <IconButton icon="remove-circle-outline" label={t('workout.restLess')} onPress={() => adjust(-15)} />
          <IconButton icon="add-circle-outline" label={t('workout.restMore')} onPress={() => adjust(15)} />
          <IconButton icon="close-circle-outline" label={t('workout.skipRest')} onPress={stop} />
        </Row>
      </Row>
    </View>
  );
}
