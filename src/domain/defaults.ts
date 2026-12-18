import type { Exercise } from './models';
import type { ExerciseTargets } from '../repositories/planRepository';

/** Sensible starting targets by movement type; editable afterwards. */
/** `restSeconds`: the user's default rest (Profile → Settings); null keeps 120 s for compound and 60 s for isolation lifts. */
export function defaultTargets(e: Exercise, restSeconds: number | null = null): ExerciseTargets {
  // Cardio: one block of 20–30 minutes (reps hold minutes).
  if (e.loadType === 'cardio') return { targetSets: 1, repMin: 20, repMax: 30, restSeconds: restSeconds ?? 60 };
  // Holds: 3 × 20–45 seconds (reps hold seconds).
  if (e.loadType === 'timed') return { targetSets: 3, repMin: 20, repMax: 45, restSeconds: restSeconds ?? 60 };
  const t =
    e.mechanic === 'compound'
      ? { targetSets: 3, repMin: 6, repMax: 10, restSeconds: 120 }
      : { targetSets: 3, repMin: 10, repMax: 15, restSeconds: 60 };
  return restSeconds ? { ...t, restSeconds } : t;
}
