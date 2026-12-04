import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Alert, View } from 'react-native';
import { IconButton, ScreenHeader, Stepper } from '../../components/common';
import { AppText, Button, Card, Divider, Field, Row, Screen, SectionHeader } from '../../components/ui';
import { muscleLabel } from '../../domain/labels';
import { formatDate, errorText, useT } from '../../i18n';
import { exerciseName } from '../../i18n/exercises';
import { dayProgramRepository, type DayProgram } from '../../repositories/dayProgramRepository';
import type { ExerciseTargets, PlanDayDetail } from '../../repositories/planRepository';
import { planRepository } from '../../repositories/planRepository';
import { colors, radius, spacing } from '../../theme';

/** Write or edit the training program for one calendar date. Never starts a workout. */
export default function DayProgramEditor() {
  const db = useSQLiteContext();
  const t = useT();
  const { day } = useLocalSearchParams<{ day: string }>();
  const [program, setProgram] = useState<DayProgram | null>(null);
  const [planDays, setPlanDays] = useState<PlanDayDetail[]>([]);
  const [hasPlanDay, setHasPlanDay] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [name, setName] = useState('');
  const [notes, setNotes] = useState('');
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState<ExerciseTargets | null>(null);

  const load = useCallback(async () => {
    const [p, activeId, fromPlan] = await Promise.all([
      dayProgramRepository.get(db, day),
      planRepository.getActivePlanId(db),
      dayProgramRepository.planDayFor(db, day),
    ]);
    const plan = activeId ? await planRepository.get(db, activeId) : null;
    setProgram(p);
    setName(p?.name ?? '');
    setNotes(p?.notes ?? '');
    setPlanDays((plan?.days ?? []).filter((d) => d.exercises.length));
    setHasPlanDay(!!fromPlan);
    setLoaded(true);
  }, [db, day]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  const run = async (fn: () => Promise<unknown>) => { // i18n-ignore
    try {
      await fn();
      await load();
    } catch (e) {
      Alert.alert(t('common.status.couldNotSave'), errorText(e, t));
    }
  };

  const defaultName = t('program.defaultName');
  const dateLabel = day ? formatDate(new Date(`${day}T12:00:00`), { weekday: 'long', month: 'long', day: 'numeric' }) : '';

  const saveName = () => {
    if (!program) return;
    if (name.trim() && name.trim() !== program.name) run(() => dayProgramRepository.rename(db, day, name));
    else setName(program.name);
  };
  const saveNotes = () => {
    if (program && notes.trim() !== (program.notes ?? '')) run(() => dayProgramRepository.setNotes(db, day, notes));
  };

  const confirmReset = () =>
    Alert.alert(t('program.resetTitle'), t('program.resetBody'), [
      { text: t('common.actions.cancel'), style: 'cancel' },
      { text: t('common.actions.remove'), style: 'destructive', onPress: () => run(() => dayProgramRepository.clear(db, day)) },
    ]);

  if (!loaded) return <Screen><ScreenHeader title={t('program.title')} subtitle={dateLabel} /></Screen>;

  return (
    <Screen>
      <ScreenHeader title={t('program.title')} subtitle={dateLabel} />

      {!program ? (
        <>
          <SectionHeader title={t('program.copyTitle')} subtitle={t('program.copyHint')} />
          <Card style={{ gap: spacing.sm }}>
            {planDays.map((d) => (
              <Button
                key={d.id}
                label={t('program.copyFromPlanDay', { name: d.name })}
                variant="secondary"
                onPress={() => run(() => dayProgramRepository.ensure(db, day, { name: d.name, copyFrom: d }))}
              />
            ))}
            <Button label={t('program.empty')} onPress={() => run(() => dayProgramRepository.ensure(db, day, { name: defaultName }))} />
            <Button label={t('program.markRest')} variant="ghost" onPress={() => run(() => dayProgramRepository.setRest(db, day, true, defaultName))} />
          </Card>
        </>
      ) : (
        <>
          <Field label={t('program.name')} value={name} onChangeText={setName} onBlur={saveName} onSubmitEditing={saveName} maxLength={50} returnKeyType="done" />
          <Field
            label={t('program.notes')}
            value={notes}
            onChangeText={setNotes}
            onBlur={saveNotes}
            placeholder={t('program.notesPlaceholder')}
            maxLength={500}
            multiline
            style={{ marginTop: spacing.md }}
          />

          {program.isRest ? (
            <Card style={{ marginTop: spacing.lg, gap: spacing.sm }}>
              <AppText variant="heading">{t('calendar.restDay')}</AppText>
              <AppText color={colors.textSecondary}>{t('calendar.restDayBody')}</AppText>
              <Button label={t('program.unmarkRest')} variant="secondary" onPress={() => run(() => dayProgramRepository.setRest(db, day, false, defaultName))} />
            </Card>
          ) : (
            <>
              <SectionHeader title={t('program.exercises')} />
              <Card style={{ gap: spacing.md }}>
                {program.exercises.length === 0 ? <AppText color={colors.textSecondary}>{t('program.noExercises')}</AppText> : null}
                {program.exercises.map((pe, i) => (
                  <View key={pe.id} style={{ gap: spacing.sm }}>
                    <Row style={{ gap: spacing.xs }}>
                      <View style={{ flex: 1 }}>
                        <AppText variant="bodyStrong">{exerciseName(pe.exercise)}</AppText>
                        <AppText variant="caption" color={colors.textSecondary}>
                          {t('program.targetLine', { sets: pe.targetSets, repMin: pe.repMin, repMax: pe.repMax, rest: pe.restSeconds })} ·{' '}
                          {muscleLabel(pe.exercise.primaryMuscle)}
                        </AppText>
                      </View>
                      <IconButton icon="arrow-up" label={t('common.actions.moveUp')} disabled={i === 0} onPress={() => run(() => dayProgramRepository.moveExercise(db, pe.id, -1))} />
                      <IconButton
                        icon="arrow-down"
                        label={t('common.actions.moveDown')}
                        disabled={i === program.exercises.length - 1}
                        onPress={() => run(() => dayProgramRepository.moveExercise(db, pe.id, 1))}
                      />
                      <IconButton
                        icon={editing === pe.id ? 'chevron-up' : 'create-outline'}
                        label={t('program.editTargets', { name: exerciseName(pe.exercise) })}
                        onPress={() => {
                          if (editing === pe.id) setEditing(null);
                          else {
                            setEditing(pe.id);
                            setDraft({ targetSets: pe.targetSets, repMin: pe.repMin, repMax: pe.repMax, restSeconds: pe.restSeconds });
                          }
                        }}
                      />
                    </Row>
                    {editing === pe.id && draft ? (
                      <View style={{ gap: spacing.sm, backgroundColor: colors.elevated, padding: spacing.md, borderRadius: radius.md }}>
                        <Row>
                          <Stepper label={t('program.sets')} value={draft.targetSets} min={1} max={10} onChange={(v) => setDraft({ ...draft, targetSets: v })} />
                          <Stepper
                            label={t('program.rest')}
                            value={draft.restSeconds}
                            min={0}
                            max={600}
                            step={15}
                            format={(v) => t('program.restValue', { seconds: v })}
                            onChange={(v) => setDraft({ ...draft, restSeconds: v })}
                          />
                        </Row>
                        <Row>
                          <Stepper label={t('program.minReps')} value={draft.repMin} min={1} max={draft.repMax} onChange={(v) => setDraft({ ...draft, repMin: v })} />
                          <Stepper label={t('program.maxReps')} value={draft.repMax} min={draft.repMin} max={100} onChange={(v) => setDraft({ ...draft, repMax: v })} />
                        </Row>
                        <Row style={{ gap: spacing.sm }}>
                          <Button
                            label={t('common.actions.remove')}
                            variant="danger"
                            style={{ flex: 1 }}
                            onPress={() => {
                              setEditing(null);
                              run(() => dayProgramRepository.removeExercise(db, pe.id));
                            }}
                          />
                          <Button
                            label={t('common.actions.save')}
                            style={{ flex: 1 }}
                            onPress={() => {
                              setEditing(null);
                              run(() => dayProgramRepository.updateTargets(db, pe.id, draft));
                            }}
                          />
                        </Row>
                      </View>
                    ) : null}
                  </View>
                ))}
                <Button
                  label={t('program.addExercise')}
                  variant="secondary"
                  onPress={() => router.push({ pathname: '/exercises', params: { pickFor: 'program', targetId: day } })}
                />
              </Card>
              <Button
                label={t('program.markRest')}
                variant="ghost"
                style={{ marginTop: spacing.sm }}
                onPress={() => run(() => dayProgramRepository.setRest(db, day, true, defaultName))}
              />
            </>
          )}

          <Divider />
          {hasPlanDay ? <Button label={t('program.resetToPlan')} variant="ghost" onPress={confirmReset} /> : null}
          {!hasPlanDay ? <Button label={t('common.actions.delete')} variant="danger" onPress={confirmReset} /> : null}
        </>
      )}

      <Button label={t('program.done')} onPress={() => router.back()} style={{ marginTop: spacing.lg }} />
    </Screen>
  );
}
