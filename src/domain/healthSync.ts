import { localDay } from '../lib/dates';

/** A body-mass sample read from a health platform, already in kg. */
export interface HealthWeightSample {
  date: Date;
  kg: number;
  /** True when this sample was written by Vyntro itself. */
  fromThisApp: boolean;
}

/**
 * Reduce health samples to at most one weight per local day (the latest
 * reading of that day), ignoring Vyntro's own samples and implausible values.
 */
export function weightsByDay(samples: HealthWeightSample[], min = 25, max = 350): { day: string; kg: number }[] {
  const latest = new Map<string, HealthWeightSample>();
  for (const s of samples) {
    if (s.fromThisApp || !(s.kg >= min && s.kg <= max)) continue;
    const day = localDay(s.date);
    const prev = latest.get(day);
    if (!prev || s.date.getTime() > prev.date.getTime()) latest.set(day, s);
  }
  return [...latest.entries()]
    .map(([day, s]) => ({ day, kg: Math.round(s.kg * 100) / 100 }))
    .sort((a, b) => a.day.localeCompare(b.day));
}

export interface HealthSettings {
  enabled: boolean;
  writeWorkouts: boolean;
  writeWeight: boolean;
  readWeight: boolean;
  /** ISO time of the last successful weight import. */
  lastImportAt: string | null;
}

export const DEFAULT_HEALTH_SETTINGS: HealthSettings = {
  enabled: false,
  writeWorkouts: true,
  writeWeight: true,
  readWeight: true,
  lastImportAt: null,
};

/** Apple Health workout activity types (HKWorkoutActivityType raw values) Vyntro writes. */
export const HEALTH_ACTIVITY = {
  strength: 50, // traditionalStrengthTraining
  running: 37,
  walking: 52,
  cycling: 13,
  rowing: 35,
  elliptical: 16,
  stairClimbing: 44,
  jumpRope: 64,
  swimming: 46,
  mixedCardio: 73,
} as const;
export type HealthActivity = keyof typeof HEALTH_ACTIVITY;

const CARDIO_ACTIVITY: Record<string, HealthActivity> = {
  running: 'running',
  incline_walk: 'walking',
  cycling: 'cycling',
  rowing_machine: 'rowing',
  elliptical: 'elliptical',
  stair_climber: 'stairClimbing',
  jump_rope: 'jumpRope',
  swimming: 'swimming',
};

/**
 * What kind of workout to record: any lifting makes it strength training; cardio only
 * becomes that activity (running, cycling…), or "mixed cardio" when there are several kinds.
 * Only exercises with at least one completed set count.
 */
export function workoutActivity(
  exercises: readonly { exercise: { id: string; loadType: string }; sets: readonly { completed: boolean }[] }[],
): HealthActivity {
  const done = exercises.filter((e) => e.sets.some((s) => s.completed));
  if (!done.length || done.some((e) => e.exercise.loadType !== 'cardio')) return 'strength';
  const kinds = new Set(done.map((e) => CARDIO_ACTIVITY[e.exercise.id] ?? 'mixedCardio'));
  return kinds.size === 1 ? [...kinds][0] : 'mixedCardio';
}
