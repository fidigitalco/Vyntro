import type { TFunction } from '../i18n';
import type { ExerciseLoadType } from './models';

/**
 * Estimated one-rep max (Epley). Only computed for 1–12 reps, where the
 * formula is reasonable; always presented to users as an *estimate*.
 */
export function estimateOneRepMax(weightKg: number, reps: number): number | null {
  if (weightKg <= 0 || reps < 1 || reps > 12) return null;
  if (reps === 1) return weightKg;
  return Math.round(weightKg * (1 + reps / 30) * 10) / 10;
}

export interface StatSet {
  weightKg: number;
  reps: number;
  completed: boolean;
  isWarmup: boolean;
}

export interface StatExercise {
  exerciseId: string;
  name: string;
  loadType: ExerciseLoadType;
  sets: StatSet[];
}

export const workingSets = (sets: StatSet[]) => sets.filter((s) => s.completed && !s.isWarmup);

/**
 * Volume load (kg × reps). Only meaningful for externally loaded movements:
 * bodyweight sets only count added load; assisted, cardio and hold sets are excluded.
 */
export function exerciseVolume(e: StatExercise): number {
  if (e.loadType === 'assisted' || e.loadType === 'cardio' || e.loadType === 'timed') return 0;
  return workingSets(e.sets).reduce((sum, s) => sum + s.weightKg * s.reps, 0);
}

export interface ExerciseBest {
  heaviestKg: number | null;
  bestE1rm: number | null;
  mostReps: number;
}

export function exerciseBest(e: StatExercise): ExerciseBest {
  const ws = workingSets(e.sets);
  let heaviest: number | null = null;
  let e1rm: number | null = null;
  let mostReps = 0;
  for (const s of ws) {
    mostReps = Math.max(mostReps, s.reps);
    if (e.loadType === 'weighted' || (e.loadType === 'bodyweight' && s.weightKg > 0)) {
      heaviest = heaviest === null ? s.weightKg : Math.max(heaviest, s.weightKg);
      const est = estimateOneRepMax(s.weightKg, s.reps);
      if (est !== null) e1rm = e1rm === null ? est : Math.max(e1rm, est);
    }
  }
  return { heaviestKg: heaviest, bestE1rm: e1rm, mostReps };
}

export type PrKind = 'heaviest' | 'e1rm' | 'reps';
export interface PersonalRecord {
  exerciseId: string;
  name: string;
  kind: PrKind;
  value: number;
  previous: number;
}

/**
 * PRs versus the user's *own previous* bests. A first-ever session for an
 * exercise produces no PRs — there is nothing to beat yet.
 */
export function findPersonalRecords(current: StatExercise[], previousBests: Map<string, ExerciseBest>): PersonalRecord[] {
  const prs: PersonalRecord[] = [];
  for (const e of current) {
    const prev = previousBests.get(e.exerciseId);
    if (!prev) continue;
    const now = exerciseBest(e);
    if (now.heaviestKg !== null && prev.heaviestKg !== null && now.heaviestKg > prev.heaviestKg) {
      prs.push({ exerciseId: e.exerciseId, name: e.name, kind: 'heaviest', value: now.heaviestKg, previous: prev.heaviestKg });
    }
    if (now.bestE1rm !== null && prev.bestE1rm !== null && now.bestE1rm > prev.bestE1rm) {
      prs.push({ exerciseId: e.exerciseId, name: e.name, kind: 'e1rm', value: now.bestE1rm, previous: prev.bestE1rm });
    }
    // Rep PRs only matter for pure bodyweight work (no load to compare).
    const pureBodyweight = e.loadType === 'bodyweight' && workingSets(e.sets).every((s) => s.weightKg === 0);
    if (pureBodyweight && prev.mostReps > 0 && now.mostReps > prev.mostReps) {
      prs.push({ exerciseId: e.exerciseId, name: e.name, kind: 'reps', value: now.mostReps, previous: prev.mostReps });
    }
  }
  return prs;
}

export function mergeBest(a: ExerciseBest | undefined, b: ExerciseBest): ExerciseBest {
  if (!a) return b;
  const max = (x: number | null, y: number | null) => (x === null ? y : y === null ? x : Math.max(x, y));
  return { heaviestKg: max(a.heaviestKg, b.heaviestKg), bestE1rm: max(a.bestE1rm, b.bestE1rm), mostReps: Math.max(a.mostReps, b.mostReps) };
}

export interface WorkoutTotals {
  durationMinutes: number | null;
  exercisesDone: number;
  workingSets: number;
  totalReps: number;
  volumeKg: number;
}

export function workoutTotals(exercises: StatExercise[], startedAt: string, endedAt: string | null): WorkoutTotals {
  const done = exercises.filter((e) => workingSets(e.sets).length > 0);
  const duration = endedAt ? Math.max(0, Math.round((Date.parse(endedAt) - Date.parse(startedAt)) / 60000)) : null;
  return {
    durationMinutes: duration,
    exercisesDone: done.length,
    workingSets: done.reduce((n, e) => n + workingSets(e.sets).length, 0),
    // Cardio reps are minutes and hold reps are seconds, not reps.
    totalReps: done.filter((e) => e.loadType !== 'cardio' && e.loadType !== 'timed').reduce((n, e) => n + workingSets(e.sets).reduce((r, s) => r + s.reps, 0), 0),
    volumeKg: Math.round(done.reduce((v, e) => v + exerciseVolume(e), 0)),
  };
}

/** A short factual summary; no motivational exaggeration. */
export function summarySentence(t: TFunction, w: WorkoutTotals, prCount: number, previous: WorkoutTotals | null): string {
  let s = t('summary.setsAcross', {
    sets: t('common.count.workingSets', { count: w.workingSets }),
    exercises: t('common.count.exercises', { count: w.exercisesDone }),
  });
  if (w.durationMinutes !== null) s += ' ' + t('summary.inMinutes', { minutes: w.durationMinutes });
  s += '.';
  if (previous && previous.volumeKg > 0 && w.volumeKg > 0) {
    const pct = Math.round(((w.volumeKg - previous.volumeKg) / previous.volumeKg) * 100);
    s += ' ' + (pct === 0 ? t('summary.volumeSame') : pct > 0 ? t('summary.volumeUp', { pct }) : t('summary.volumeDown', { pct: Math.abs(pct) }));
  }
  if (prCount > 0) s += ' ' + t('summary.prs', { count: prCount });
  return s;
}
