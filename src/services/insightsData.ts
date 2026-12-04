import { EXERCISE_SEED } from '../data/exercises';
import type { Db } from '../db/types';
import { buildInsights, type ExerciseHistory, type Insight } from '../domain/insights';
import type { MuscleGroup, Profile } from '../domain/models';
import { DEFAULT_VOLUME_GUIDANCE, weeklyVolume, type MuscleVolume, type VolumeGuidance } from '../domain/volume';
import { findPersonalRecords, type PersonalRecord } from '../domain/workoutStats';
import { addDays, localDay, startOfWeek, weekdayIndex } from '../lib/dates';
import { bodyWeightRepository } from '../repositories/bodyWeightRepository';
import { foodRepository } from '../repositories/foodRepository';
import { SETTINGS_KEYS, settingsRepository } from '../repositories/settingsRepository';
import { workoutRepository } from '../repositories/workoutRepository';

const SEED_IDS = new Set(EXERCISE_SEED.map((e) => e.id));
export const isBuiltInExercise = (id: string) => SEED_IDS.has(id);

export function weekBounds(offset: number) {
  const start = startOfWeek();
  start.setDate(start.getDate() + offset * 7);
  const end = new Date(start);
  end.setDate(end.getDate() + 7);
  return { start, end, startDay: localDay(start), lastDay: addDays(localDay(start), 6) };
}

export async function volumeFor(db: Db, start: Date, end: Date): Promise<MuscleVolume[]> {
  const guidance = await settingsRepository.get<VolumeGuidance>(db, SETTINGS_KEYS.volumeGuidance, DEFAULT_VOLUME_GUIDANCE);
  const factor = await settingsRepository.get<number>(db, SETTINGS_KEYS.secondaryFactor, 0);
  return weeklyVolume(await workoutRepository.volumeSets(db, start.toISOString(), end.toISOString()), { guidance, secondaryFactor: factor });
}

export async function recentExercises(db: Db, limit = 6): Promise<ExerciseHistory[]> {
  const logged = (await workoutRepository.loggedExercises(db)).slice(0, limit);
  return Promise.all(
    logged.map(async (e) => ({ exerciseId: e.exerciseId, name: e.name, sessions: await workoutRepository.exerciseSessions(db, e.exerciseId, { limit: 12 }) })),
  );
}

/** Insights for "now" (Home screen). */
export async function currentInsights(db: Db, profile: Profile): Promise<Insight[]> {
  const now = new Date();
  const today = localDay(now);
  const { start, end } = weekBounds(0);
  const recent = (await workoutRepository.history(db, 60)).filter((w) => Date.parse(w.startedAt) >= now.getTime() - 7 * 86400000);
  const protein = await foodRepository.dailyTotals(db, addDays(today, -3), addDays(today, -1));
  const weights = await bodyWeightRepository.list(db, addDays(today, -30));
  return buildInsights({
    now,
    weekday: weekdayIndex(now),
    daysPerWeekTarget: profile.daysPerWeek,
    workoutsThisWeek: recent.filter((w) => Date.parse(w.startedAt) >= start.getTime()).length,
    trainingDaysLast7: new Set(recent.map((w) => localDay(new Date(w.startedAt)))).size,
    volumeThisWeek: await volumeFor(db, start, end),
    focusAreas: profile.focusAreas as MuscleGroup[],
    proteinTarget: profile.proteinTargetG,
    proteinRecentDays: [...protein].reverse().map((p) => ({ day: p.day, proteinG: p.proteinG })),
    weights30d: weights.map((w) => ({ day: w.measuredOn, kg: w.weightKg })),
    exercises: await recentExercises(db),
  });
}

export interface WeeklyReport {
  startDay: string;
  workouts: number;
  minutes: number;
  workingSets: number;
  muscles: MuscleVolume[];
  avgProteinG: number | null;
  proteinDays: number;
  weightChangeKg: number | null;
  prs: PersonalRecord[];
  focus: Insight[];
}

/** Summary of one calendar week (offset 0 = this week, -1 = last week …). */
export async function weeklyReport(db: Db, profile: Profile, offset: number): Promise<WeeklyReport> {
  const { start, end, startDay, lastDay } = weekBounds(offset);
  const inWeek = (await workoutRepository.history(db, 200)).filter((w) => {
    const t = Date.parse(w.startedAt);
    return t >= start.getTime() && t < end.getTime();
  });
  const minutes = inWeek.reduce((m, w) => m + (w.endedAt ? Math.max(0, Math.round((Date.parse(w.endedAt) - Date.parse(w.startedAt)) / 60000)) : 0), 0);
  const muscles = await volumeFor(db, start, end);

  const food = await foodRepository.dailyTotals(db, startDay, lastDay);
  const avgProteinG = food.length ? Math.round(food.reduce((n, d) => n + d.proteinG, 0) / food.length) : null;

  const weights = (await bodyWeightRepository.list(db, startDay)).filter((w) => w.measuredOn <= lastDay);
  const weightChangeKg = weights.length >= 2 ? Math.round((weights[weights.length - 1].weightKg - weights[0].weightKg) * 10) / 10 : null;

  const prs: PersonalRecord[] = [];
  for (const w of inWeek) {
    const detail = await workoutRepository.get(db, w.id);
    if (!detail) continue;
    const stats = detail.exercises.map((e) => ({ exerciseId: e.exerciseId, name: e.exercise.name, loadType: e.exercise.loadType, sets: e.sets }));
    const bests = await workoutRepository.bestsBefore(db, stats.map((s) => s.exerciseId), detail.workout.startedAt);
    prs.push(...findPersonalRecords(stats, bests));
  }

  const focus = buildInsights({
    now: offset === 0 ? new Date() : new Date(end.getTime() - 1),
    weekday: offset === 0 ? weekdayIndex() : 6,
    daysPerWeekTarget: profile.daysPerWeek,
    workoutsThisWeek: inWeek.length,
    trainingDaysLast7: new Set(inWeek.map((w) => localDay(new Date(w.startedAt)))).size,
    volumeThisWeek: muscles,
    focusAreas: profile.focusAreas as MuscleGroup[],
    proteinTarget: profile.proteinTargetG,
    proteinRecentDays: [...food].reverse().slice(0, 3).map((p) => ({ day: p.day, proteinG: p.proteinG })),
    weights30d: [],
    exercises: [],
  }).filter((i) => i.tone !== 'positive');

  return {
    startDay,
    workouts: inWeek.length,
    minutes,
    workingSets: inWeek.reduce((n, w) => n + w.workingSets, 0),
    muscles: muscles.filter((m) => m.sets > 0).sort((a, b) => b.sets - a.sets),
    avgProteinG,
    proteinDays: food.length,
    weightChangeKg,
    prs,
    focus,
  };
}
