import { router } from 'expo-router';
import { Alert } from 'react-native';
import type { Db } from '../db/types';
import type { ExerciseTargets } from '../repositories/planRepository';
import { dayProgramRepository } from '../repositories/dayProgramRepository';
import { workoutRepository } from '../repositories/workoutRepository';
import { errorText, translate as t } from '../i18n';

type Program = { id?: string; planDayId?: string | null; name: string; exercises: (ExerciseTargets & { exerciseId: string })[] };

/**
 * Starts a workout (from a plan day, a calendar program, or empty) and opens
 * the logger. Only ever called from an explicit "Start" button. Resumes
 * instead if one is already active.
 */
export async function startWorkout(db: Db, planDayId: string | null, program?: Program) {
  try {
    const active = await workoutRepository.getActiveId(db);
    if (active) {
      Alert.alert(t('train.inProgress'), t('train.alreadyInProgress'), [
        { text: t('common.actions.cancel'), style: 'cancel' },
        { text: t('train.resumeIt'), onPress: () => router.push('/workout') },
      ]);
      return;
    }
    await workoutRepository.start(db, { planDayId, program, name: planDayId || program ? undefined : t('defaults.workoutName') });
    router.push('/workout');
  } catch (e) {
    Alert.alert(t('train.couldNotStart'), errorText(e, t));
  }
}

/** Starts whatever the calendar shows for a date (own program → plan day → empty). */
export async function startForDay(db: Db, day: string) {
  const r = await dayProgramRepository.resolve(db, day);
  if (r.source === 'plan') return startWorkout(db, r.planDay.id);
  if (r.source === 'custom' && r.exercises.length) {
    return startWorkout(db, null, { id: r.program.id, planDayId: r.program.planDayId, name: r.name, exercises: r.exercises });
  }
  return startWorkout(db, null);
}
