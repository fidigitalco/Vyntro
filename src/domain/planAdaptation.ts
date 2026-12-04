/**
 * Fits a starter plan to the person: swaps exercises that load an injured or
 * sore area for gentler ones, and trims a day that would not fit the session
 * length they chose. The original template is never changed.
 */
import type { PlanTemplate, TemplateDay, TemplateExercise } from '../data/templates';
import { EXERCISE_SEED } from '../data/exercises';
import type { Equipment, ExerciseEquipment, Limitation } from './models';

/** Exercises that commonly aggravate each area. */
export const LIMITATION_RISKS: Record<Limitation, readonly string[]> = {
  shoulder: [
    'bench_press',
    'incline_bench_press',
    'dip',
    'assisted_dip',
    'overhead_press',
    'db_shoulder_press',
    'skull_crusher',
    'close_grip_bench',
    'overhead_triceps_ext',
    'pull_up',
  ],
  lower_back: ['deadlift', 'barbell_row', 'back_squat', 'front_squat', 'romanian_deadlift', 'db_romanian_deadlift', 'overhead_press', 'kb_swing', 'ab_wheel'],
  knee: ['back_squat', 'front_squat', 'hack_squat', 'bulgarian_split_squat', 'walking_lunge', 'goblet_squat', 'bodyweight_squat'],
  wrist_elbow: ['barbell_curl', 'skull_crusher', 'close_grip_bench', 'front_squat', 'push_up', 'dip', 'assisted_dip'],
};

/** Gentler options for the same job, best first. */
const ALTERNATIVES: Record<string, readonly string[]> = {
  bench_press: ['machine_chest_press', 'db_bench_press', 'push_up'],
  incline_bench_press: ['incline_db_press', 'machine_chest_press', 'push_up'],
  dip: ['machine_chest_press', 'db_bench_press', 'push_up'],
  assisted_dip: ['machine_chest_press', 'db_bench_press'],
  push_up: ['machine_chest_press', 'db_bench_press'],
  overhead_press: ['db_shoulder_press', 'lateral_raise', 'cable_lateral_raise'],
  db_shoulder_press: ['lateral_raise', 'cable_lateral_raise'],
  skull_crusher: ['triceps_pushdown'],
  close_grip_bench: ['triceps_pushdown'],
  overhead_triceps_ext: ['triceps_pushdown'],
  pull_up: ['lat_pulldown', 'assisted_pull_up', 'inverted_row'],
  deadlift: ['hip_thrust', 'lying_leg_curl', 'glute_bridge'],
  barbell_row: ['chest_supported_row', 'seated_cable_row', 'db_row', 'inverted_row'],
  back_squat: ['leg_press', 'goblet_squat', 'glute_bridge'],
  front_squat: ['leg_press', 'goblet_squat', 'glute_bridge'],
  hack_squat: ['leg_press', 'glute_bridge'],
  bulgarian_split_squat: ['leg_press', 'hip_thrust', 'glute_bridge'],
  walking_lunge: ['leg_press', 'glute_bridge'],
  goblet_squat: ['leg_press', 'glute_bridge'],
  bodyweight_squat: ['glute_bridge'],
  romanian_deadlift: ['lying_leg_curl', 'seated_leg_curl', 'glute_bridge'],
  db_romanian_deadlift: ['lying_leg_curl', 'seated_leg_curl', 'glute_bridge'],
  kb_swing: ['glute_bridge', 'hip_thrust'],
  ab_wheel: ['plank', 'cable_crunch'],
  barbell_curl: ['hammer_curl', 'cable_curl'],
};

const EQUIPMENT_OK: Record<Equipment, readonly ExerciseEquipment[] | 'all'> = {
  full_gym: 'all',
  mixed: 'all',
  dumbbells: ['dumbbell', 'bodyweight', 'kettlebell', 'band', 'other'],
  bodyweight: ['bodyweight', 'band', 'other'],
};

const byId = new Map(EXERCISE_SEED.map((e) => [e.id, e]));

/** The areas this exercise may load, out of the ones the person listed. */
export function riskyFor(exerciseId: string, limitations: readonly Limitation[]): Limitation[] {
  return limitations.filter((l) => LIMITATION_RISKS[l].includes(exerciseId));
}

function usable(exerciseId: string, equipment: Equipment): boolean {
  const ok = EQUIPMENT_OK[equipment];
  const e = byId.get(exerciseId);
  return !!e && (ok === 'all' || ok.includes(e.equipment));
}

// ---------- Session length ----------

const WORK_SECONDS_PER_SET = 45;
const SETUP_SECONDS_PER_EXERCISE = 90;
const WARMUP_MINUTES = 5;
const MIN_EXERCISES = 3;
const MIN_SETS = 2;

/** Rough length of a day in minutes: work, rest between sets, setup, and a short warm-up. */
export function estimateMinutes(exercises: readonly Pick<TemplateExercise, 'sets' | 'restSeconds'>[]): number {
  const seconds = exercises.reduce(
    (sum, e) => sum + e.sets * WORK_SECONDS_PER_SET + Math.max(0, e.sets - 1) * e.restSeconds + SETUP_SECONDS_PER_EXERCISE,
    0,
  );
  return Math.round(seconds / 60 + WARMUP_MINUTES);
}

const isIsolation = (id: string) => byId.get(id)?.mechanic === 'isolation';

/**
 * Shortens a day until it fits: first one set less on later exercises (accessories first, never
 * below 2), then drops accessories from the end, then later compound lifts. Keeps at least 3 exercises.
 */
export function fitToMinutes(exercises: TemplateExercise[], minutes: number): TemplateExercise[] {
  const list = exercises.map((e) => ({ ...e }));
  const fits = () => estimateMinutes(list) <= minutes;
  while (!fits()) {
    // 1. Fewer sets: accessories (from the end), then compounds after the first exercise.
    const order = [...list.keys()].reverse();
    const candidate =
      order.find((i) => isIsolation(list[i].exerciseId) && list[i].sets > MIN_SETS) ??
      order.find((i) => i > 0 && list[i].sets > MIN_SETS + 1);
    if (candidate !== undefined) {
      list[candidate].sets -= 1;
      continue;
    }
    if (list.length <= MIN_EXERCISES) break;
    // 2. Drop the last accessory, else the last exercise.
    const drop = order.find((i) => isIsolation(list[i].exerciseId)) ?? list.length - 1;
    list.splice(drop, 1);
  }
  return list;
}

// ---------- Whole plan ----------

export interface AdaptOptions {
  limitations: readonly Limitation[];
  sessionMinutes: number | null;
  equipment: Equipment;
}

export interface AdaptResult {
  template: PlanTemplate;
  /** Exercises replaced by a gentler one. */
  swapped: number;
  /** Risky exercises removed because no suitable alternative was left. */
  removed: number;
  /** Days shortened to fit the session length. */
  shortened: number;
}

function adaptDay(day: TemplateDay, o: AdaptOptions, counts: { swapped: number; removed: number; shortened: number }): TemplateDay {
  const out: TemplateExercise[] = [];
  for (const e of day.exercises) {
    if (!riskyFor(e.exerciseId, o.limitations).length) {
      out.push(e);
      continue;
    }
    const taken = new Set([...day.exercises.map((x) => x.exerciseId), ...out.map((x) => x.exerciseId)]);
    const alt = (ALTERNATIVES[e.exerciseId] ?? []).find(
      (id) => !taken.has(id) && !riskyFor(id, o.limitations).length && usable(id, o.equipment),
    );
    if (alt) {
      out.push({ ...e, exerciseId: alt });
      counts.swapped += 1;
    } else {
      counts.removed += 1;
    }
  }
  let exercises = out;
  if (o.sessionMinutes && estimateMinutes(exercises) > o.sessionMinutes) {
    exercises = fitToMinutes(exercises, o.sessionMinutes);
    counts.shortened += 1;
  }
  return { ...day, exercises };
}

export function adaptTemplate(t: PlanTemplate, o: AdaptOptions): AdaptResult {
  const counts = { swapped: 0, removed: 0, shortened: 0 };
  const days = t.days.map((d) => adaptDay(d, o, counts));
  return { template: { ...t, days }, ...counts };
}
