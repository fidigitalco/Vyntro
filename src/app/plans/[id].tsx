import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Alert, View } from 'react-native';
import { IconButton, Pill, ScreenHeader, Stepper } from '../../components/common';
import { AppText, Button, Card, Chip, Divider, Field, Row, Screen, SectionHeader } from '../../components/ui';
import { muscleLabel, weekdayShort } from '../../domain/labels';
import { FREE_PLAN_LIMIT } from '../../domain/pro';
import { planRepository, type ExerciseTargets, type PlanDetail } from '../../repositories/planRepository';
import { refreshReminders } from '../../services/reminders';
import { useProStore } from '../../state/proStore';
import { colors, spacing } from '../../theme';
import { errorText, useT } from '../../i18n';
import { exerciseName } from '../../i18n/exercises';
import { MuscleMap } from '../../components/MuscleMap';

const WEEKDAYS = [0, 1, 2, 3, 4, 5, 6];

export default function PlanEditor() {
  const db = useSQLiteContext();
  const t = useT();
  const { id } = useLocalSearchParams<{ id: string }>();
  const isPro = useProStore((s) => s.isPro);
  const [plan, setPlan] = useState<PlanDetail | null>(null);
  const [name, setName] = useState('');
  const [isActive, setIsActive] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState<ExerciseTargets | null>(null);

  const load = useCallback(async () => {
    const p = await planRepository.get(db, id);
    setPlan(p);
    if (p) setName(p.name);
    setIsActive((await planRepository.getActivePlanId(db)) === id);
  }, [db, id]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  const run = async (fn: () => Promise<unknown>) => { // i18n-ignore
    try {
      await fn();
      await load();
      refreshReminders(db);
    } catch (e) {
      Alert.alert(t('common.status.couldNotSave'), errorText(e, t));
    }
  };

  if (!plan) {
    return (
      <Screen>
        <ScreenHeader title={t('plans.editor.plan')} />
        <AppText color={colors.textSecondary}>{t('plans.editor.notFound')}</AppText>
      </Screen>
    );
  }

  const saveName = () => {
    if (name.trim() && name.trim() !== plan.name) run(() => planRepository.rename(db, plan.id, name));
    else setName(plan.name);
  };

  const confirmDelete = () =>
    Alert.alert(t('plans.editor.deleteTitle'), t('plans.editor.deleteBody'), [
      { text: t('common.actions.cancel'), style: 'cancel' },
      {
        text: t('common.actions.delete'),
        style: 'destructive',
        onPress: async () => {
          await planRepository.remove(db, plan.id);
          router.back();
        },
      },
    ]);

  const duplicate = async () => {
    const count = await planRepository.count(db);
    if (!isPro && count >= FREE_PLAN_LIMIT) return router.push('/pro');
    const newId = await planRepository.duplicate(db, plan.id);
    router.push({ pathname: '/plans/[id]', params: { id: newId } });
  };

  const totalSets = (dayIdx: number) => plan.days[dayIdx].exercises.reduce((n, e) => n + e.targetSets, 0);

  return (
    <Screen>
      <ScreenHeader title={t('plans.editor.title')} subtitle={isActive ? t('plans.editor.current') : undefined} />

      <Field label={t('plans.editor.planName')} value={name} onChangeText={setName} onBlur={saveName} onSubmitEditing={saveName} returnKeyType="done" maxLength={50} />

      <Row style={{ marginTop: spacing.md, gap: spacing.sm }}>
        {isActive ? (
          <Button label={t('plans.editor.currentCheck')} variant="secondary" onPress={() => run(() => planRepository.setActivePlanId(db, null))} style={{ flex: 1 }} />
        ) : (
          <Button label={t('plans.editor.makeCurrent')} onPress={() => run(() => planRepository.setActivePlanId(db, plan.id))} style={{ flex: 1 }} />
        )}
      </Row>

      {plan.days.map((day, di) => (
        <View key={day.id}>
          <SectionHeader title={day.name} subtitle={t('plans.editor.daySubtitle', {
              exercises: t('common.count.exercises', { count: day.exercises.length }),
              sets: t('common.count.sets', { count: totalSets(di) }),
            })} />
          <Card style={{ gap: spacing.md }}>
            <DayName initial={day.name} onSave={(n) => run(() => planRepository.renameDay(db, day.id, n))} />

            <View style={{ gap: spacing.xs }}>
              <AppText variant="caption" color={colors.textSecondary}>
                {t('plans.editor.trainingDayHint')}
              </AppText>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
                {WEEKDAYS.map((wi) => (
                  <Chip
                    key={wi}
                    label={weekdayShort(wi)}
                    selected={day.weekday === wi}
                    onPress={() => run(() => planRepository.setDayWeekday(db, day.id, day.weekday === wi ? null : wi))}
                  />
                ))}
              </View>
            </View>

            <Divider />

            {day.exercises.length === 0 ? (
              <AppText color={colors.textSecondary}>{t('plans.editor.noExercises')}</AppText>
            ) : (
              day.exercises.map((pe, i) => (
                <View key={pe.id} style={{ gap: spacing.sm }}>
                  <Row style={{ gap: spacing.sm }}>
                    <MuscleMap primary={pe.exercise.primaryMuscle} secondary={pe.exercise.secondaryMuscles} sides="best" height={48} />
                    <View style={{ flex: 1 }}>
                      <AppText variant="bodyStrong">{exerciseName(pe.exercise)}</AppText>
                      <AppText variant="caption" color={colors.textSecondary}>
                        {t('plans.editor.targetLine', {
                          sets: pe.targetSets,
                          repMin: pe.repMin,
                          repMax: pe.repMax,
                          rest: Math.round(pe.restSeconds / 15) * 15,
                          muscle: muscleLabel(pe.exercise.primaryMuscle),
                        })}
                      </AppText>
                    </View>
                    <IconButton icon="arrow-up" label={t('common.actions.moveUp')} disabled={i === 0} onPress={() => run(() => planRepository.moveExercise(db, pe.id, -1))} />
                    <IconButton
                      icon="arrow-down"
                      label={t('common.actions.moveDown')}
                      disabled={i === day.exercises.length - 1}
                      onPress={() => run(() => planRepository.moveExercise(db, pe.id, 1))}
                    />
                    <IconButton
                      icon={editing === pe.id ? 'chevron-up' : 'create-outline'}
                      label={t('plans.editor.editTargets', { name: exerciseName(pe.exercise) })}
                      onPress={() => {
                        if (editing === pe.id) {
                          setEditing(null);
                        } else {
                          setEditing(pe.id);
                          setDraft({ targetSets: pe.targetSets, repMin: pe.repMin, repMax: pe.repMax, restSeconds: pe.restSeconds });
                        }
                      }}
                    />
                  </Row>
                  {editing === pe.id && draft ? (
                    <View style={{ gap: spacing.sm, backgroundColor: colors.elevated, padding: spacing.md, borderRadius: 12 }}>
                      <Row>
                        <Stepper label={t('plans.editor.sets')} value={draft.targetSets} min={1} max={10} onChange={(v) => setDraft({ ...draft, targetSets: v })} />
                        <Stepper
                          label={t('plans.editor.rest')}
                          value={draft.restSeconds}
                          min={0}
                          max={600}
                          step={15}
                          format={(v) => t('plans.editor.restValue', { seconds: v })}
                          onChange={(v) => setDraft({ ...draft, restSeconds: v })}
                        />
                      </Row>
                      <Row>
                        <Stepper
                          label={t('plans.editor.minReps')}
                          value={draft.repMin}
                          min={1}
                          max={draft.repMax}
                          onChange={(v) => setDraft({ ...draft, repMin: v })}
                        />
                        <Stepper
                          label={t('plans.editor.maxReps')}
                          value={draft.repMax}
                          min={draft.repMin}
                          max={100}
                          onChange={(v) => setDraft({ ...draft, repMax: v })}
                        />
                      </Row>
                      <Row style={{ gap: spacing.sm }}>
                        <Button
                          label={t('common.actions.remove')}
                          variant="danger"
                          style={{ flex: 1 }}
                          onPress={() => {
                            setEditing(null);
                            run(() => planRepository.removeExercise(db, pe.id));
                          }}
                        />
                        <Button
                          label={t('common.actions.save')}
                          style={{ flex: 1 }}
                          onPress={() => {
                            setEditing(null);
                            run(() => planRepository.updateExerciseTargets(db, pe.id, draft));
                          }}
                        />
                      </Row>
                    </View>
                  ) : null}
                </View>
              ))
            )}

            <Button
              label={t('plans.editor.addExercise')}
              variant="secondary"
              onPress={() => router.push({ pathname: '/exercises', params: { pickFor: 'plan', targetId: day.id } })}
            />

            <Divider />
            <Row style={{ justifyContent: 'space-between' }}>
              <Row style={{ gap: 0 }}>
                <IconButton icon="arrow-up" label={t('plans.editor.moveDayUp')} disabled={di === 0} onPress={() => run(() => planRepository.moveDay(db, day.id, -1))} />
                <IconButton
                  icon="arrow-down"
                  label={t('plans.editor.moveDayDown')}
                  disabled={di === plan.days.length - 1}
                  onPress={() => run(() => planRepository.moveDay(db, day.id, 1))}
                />
                <IconButton
                  icon="trash-outline"
                  label={t('plans.editor.deleteDay', { name: day.name })}
                  color={colors.error}
                  onPress={() =>
                    Alert.alert(t('plans.editor.deleteDayTitle', { name: day.name }), undefined, [
                      { text: t('common.actions.cancel'), style: 'cancel' },
                      { text: t('common.actions.delete'), style: 'destructive', onPress: () => run(() => planRepository.removeDay(db, day.id)) },
                    ])
                  }
                />
              </Row>
            </Row>
          </Card>
        </View>
      ))}

      {plan.days.length < 7 ? (
        <Button
          label={t('plans.editor.addDay')}
          variant="secondary"
          style={{ marginTop: spacing.lg }}
          onPress={() => run(() => planRepository.addDay(db, plan.id, t('defaults.dayName', { n: plan.days.length + 1 })))}
        />
      ) : null}

      <Card style={{ marginTop: spacing.lg, gap: spacing.sm }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
          <Pill label={t('plans.editor.scheduledDays', { count: plan.days.filter((d) => d.weekday !== null).length })} />
          <Pill label={t('plans.editor.restDays', { count: 7 - plan.days.filter((d) => d.weekday !== null).length })} color={colors.secondary} />
        </View>
        <Row style={{ gap: spacing.sm }}>
          <IconButton icon="arrow-up-circle-outline" label={t('plans.editor.movePlanEarlier')} onPress={() => run(() => planRepository.movePlan(db, plan.id, -1))} />
          <IconButton icon="arrow-down-circle-outline" label={t('plans.editor.movePlanLater')} onPress={() => run(() => planRepository.movePlan(db, plan.id, 1))} />
          <Button label={t('plans.editor.duplicate')} variant="secondary" onPress={duplicate} style={{ flex: 1 }} />
          <Button label={t('common.actions.delete')} variant="danger" onPress={confirmDelete} style={{ flex: 1 }} />
        </Row>
      </Card>
    </Screen>
  );
}

function DayName({ initial, onSave }: { initial: string; onSave: (name: string) => void }) {
  const t = useT();
  const [v, setV] = useState(initial);
  const commit = () => {
    if (v.trim() && v.trim() !== initial) onSave(v);
    else setV(initial);
  };
  return <Field label={t('plans.editor.dayName')} value={v} onChangeText={setV} onBlur={commit} onSubmitEditing={commit} maxLength={50} returnKeyType="done" />;
}
