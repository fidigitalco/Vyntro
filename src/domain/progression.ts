import type { TKey } from '../i18n/en';
import type { Params } from '../i18n/types';
import type { ExerciseLoadType } from './models';

/**
 * Rule-based, transparent progressive-overload guidance.
 *
 * Principles (from the product brief):
 *  - Based only on the user's own logged sets for the same exercise.
 *  - Suggest a small load increase only when the top of the rep range was
 *    reached in all required sets at a manageable effort.
 *  - Otherwise repeat the load and add reps; on a drop, hold or reduce.
 *  - Never applied automatically — the UI must ask the user to accept.
 *  - Never claims anything about form, injury risk or recovery.
 */

export interface LoggedSet {
  weightKg: number;
  reps: number;
  rpe: number | null;
}

/** Completed, non-warm-up sets from one session of a single exercise. */
export interface SessionPerformance {
  date: string;
  sets: LoggedSet[];
}

export interface RepTarget {
  sets: number;
  repMin: number;
  repMax: number;
}

export interface ProgressionInput {
  target: RepTarget;
  loadType: ExerciseLoadType;
  incrementKg: number;
  /** Most recent session first. */
  history: SessionPerformance[];
}

export type SuggestionKind = 'no_history' | 'increase_load' | 'add_reps' | 'repeat' | 'reduce_load';

export interface ProgressionSuggestion {
  kind: SuggestionKind;
  /** Suggested load (kg) for next session; null when there is no basis. */
  weightKg: number | null;
  /** Suggested reps per set, one entry per target set. */
  targetReps: number[];
  /** Translation key of the short, plain-language explanation shown with every suggestion. */
  reasonKey: TKey;
  reasonParams?: Params;
}

/** RPE at or above this is treated as "near-maximal" and blocks load increases. */
export const HIGH_EFFORT_RPE = 9.5;

const EPS = 1e-6;
const sameWeight = (a: number, b: number) => Math.abs(a - b) < EPS;
const roundKg = (kg: number) => Math.round(kg * 100) / 100;

function workingWeight(session: SessionPerformance): number {
  return Math.max(...session.sets.map((s) => s.weightKg));
}

function setsAt(session: SessionPerformance, weightKg: number): LoggedSet[] {
  return session.sets.filter((s) => sameWeight(s.weightKg, weightKg));
}

const totalReps = (sets: LoggedSet[]) => sets.reduce((sum, s) => sum + s.reps, 0);

/** More than half of the working sets fell below the bottom of the range. */
function mostlyBelowRange(sets: LoggedSet[], repMin: number): boolean {
  if (sets.length === 0) return false;
  return sets.filter((s) => s.reps < repMin).length > sets.length / 2;
}

/**
 * For assisted movements "progress" means *less* assistance, so the direction
 * of a load change is inverted.
 */
function heavier(weightKg: number, increment: number, loadType: ExerciseLoadType): number {
  return loadType === 'assisted' ? Math.max(0, roundKg(weightKg - increment)) : roundKg(weightKg + increment);
}

function lighter(weightKg: number, increment: number, loadType: ExerciseLoadType): number {
  return loadType === 'assisted' ? roundKg(weightKg + increment) : Math.max(0, roundKg(weightKg - increment));
}

function repeatReps(sets: LoggedSet[], target: RepTarget): number[] {
  return Array.from({ length: target.sets }, (_, i) => clamp(sets[i]?.reps ?? target.repMin, target));
}

const clamp = (reps: number, t: RepTarget) => Math.min(t.repMax, Math.max(t.repMin, reps));

export function suggestNext(input: ProgressionInput): ProgressionSuggestion {
  const { target, loadType, incrementKg, history } = input;
  const last = history.find((s) => s.sets.length > 0);

  // No load/rep progression for cardio or holds: treated like a first session (no suggestion card).
  if (!last || loadType === 'cardio' || loadType === 'timed') {
    return {
      kind: 'no_history',
      weightKg: null,
      targetReps: Array(target.sets).fill(target.repMin),
      reasonKey: 'progression.noHistory',
      reasonParams: { repMin: target.repMin, repMax: target.repMax },
    };
  }

  const weight = workingWeight(last);
  const working = setsAt(last, weight);
  const reachedTop = working.length >= target.sets && working.slice(0, target.sets).every((s) => s.reps >= target.repMax);

  if (reachedTop) {
    const nearMax = working.some((s) => s.rpe !== null && s.rpe >= HIGH_EFFORT_RPE);
    if (nearMax) {
      return {
        kind: 'repeat',
        weightKg: weight,
        targetReps: Array(target.sets).fill(target.repMax),
        reasonKey: 'progression.topRangeHighEffort',
      };
    }
    const next = heavier(weight, incrementKg, loadType);
    return {
      kind: 'increase_load',
      weightKg: next,
      targetReps: Array(target.sets).fill(target.repMin),
      reasonKey: loadType === 'assisted' ? 'progression.topRangeAssisted' : 'progression.topRange',
    };
  }

  const prev = history.slice(history.indexOf(last) + 1).find((s) => s.sets.length > 0);
  const prevWorking = prev && sameWeight(workingWeight(prev), weight) ? setsAt(prev, weight) : null;

  if (mostlyBelowRange(working, target.repMin)) {
    if (prevWorking && mostlyBelowRange(prevWorking, target.repMin)) {
      const next = lighter(weight, incrementKg, loadType);
      return {
        kind: 'reduce_load',
        weightKg: next,
        targetReps: Array(target.sets).fill(target.repMin),
        reasonKey: 'progression.twoSessionsBelow',
      };
    }
    return {
      kind: 'repeat',
      weightKg: weight,
      targetReps: Array(target.sets).fill(target.repMin),
      reasonKey: 'progression.belowRange',
    };
  }

  if (prevWorking && totalReps(working) < totalReps(prevWorking)) {
    return {
      kind: 'repeat',
      weightKg: weight,
      targetReps: repeatReps(prevWorking, target),
      reasonKey: 'progression.fewerReps',
    };
  }

  if (working.length < target.sets) {
    return {
      kind: 'repeat',
      weightKg: weight,
      targetReps: repeatReps(working, target),
      reasonKey: 'progression.fewerSets',
      reasonParams: { done: working.length, target: target.sets },
    };
  }

  return {
    kind: 'add_reps',
    weightKg: weight,
    targetReps: Array.from({ length: target.sets }, (_, i) => clamp((working[i]?.reps ?? target.repMin) + 1, target)),
    reasonKey: 'progression.addReps',
  };
}
