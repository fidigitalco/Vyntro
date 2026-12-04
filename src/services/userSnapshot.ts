/**
 * One call → everything we know about the user today, built on-device.
 * Used by the "My summary" screen, the shareable text summary and (later)
 * as context for the AI coach. Nothing leaves the device from here.
 */
import type { Db } from '../db/types';
import { dailyGuide, type DayIntake, type GuideTip } from '../domain/dailyGuide';
import type { Profile } from '../domain/models';
import { ageFromBirthYear } from '../domain/nutritionTargets';
import { addDays, localDay, startOfWeek } from '../lib/dates';
import { bodyWeightRepository } from '../repositories/bodyWeightRepository';
import { dashboardRepository } from '../repositories/dashboardRepository';
import { planRepository } from '../repositories/planRepository';
import { foodRepository } from '../repositories/foodRepository';
import { waterRepository } from '../repositories/waterRepository';
import type { CoachSummary } from './api/types';
import { currentInsights, recentExercises, volumeFor, weekBounds } from './insightsData';
import { strengthTrend } from '../domain/insights';

export interface UserSnapshot {
  day: string;
  person: {
    name: string | null;
    age: number | null;
    sex: Profile['sex'];
    heightCm: number | null;
    weightKg: number | null;
    weightOn: string | null;
    targetWeightKg: number | null;
    weightChange30dKg: number | null;
  };
  training: {
    goal: Profile['goal'];
    experience: Profile['experience'];
    equipment: Profile['equipment'];
    daysPerWeek: number;
    planName: string | null;
    focusAreas: Profile['focusAreas'];
    workoutsThisWeek: number;
    workoutsLast4Weeks: number;
    lastWorkout: { name: string; startedAt: string; sets: number } | null;
  };
  today: {
    intake: DayIntake;
    targets: { calories: number | null; proteinG: number | null; carbsG: number | null; fatG: number | null };
    waterMl: number;
    waterTargetMl: number;
  };
  last7: { daysLogged: number; avgCalories: number | null; avgProteinG: number | null; avgCarbsG: number | null; avgFatG: number | null };
  guide: GuideTip[];
  insightKeys: string[];
  /** Working sets per muscle this week (for the AI coach). */
  weeklySetsByMuscle: Record<string, number>;
  /** Up to 5 lifts with their ~4-week estimated-1RM change. */
  strengthTrends: { exercise: string; pct: number }[];
}

const avg = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null);

export async function buildUserSnapshot(db: Db, profile: Profile, now = new Date()): Promise<UserSnapshot> {
  const day = localDay(now);
  const weekStart = startOfWeek(now).toISOString();
  const fourWeeksAgo = new Date(now.getTime() - 28 * 86400000).toISOString();

  const [intake, workoutsThisWeek, workoutsLast4Weeks, last, waterMl, waterTargetMl, food7, weights, latest] = await Promise.all([
    dashboardRepository.nutritionTotals(db, day),
    dashboardRepository.completedWorkoutCount(db, weekStart),
    dashboardRepository.completedWorkoutCount(db, fourWeeksAgo),
    dashboardRepository.lastCompletedWorkout(db),
    waterRepository.totalForDay(db, day),
    waterRepository.target(db),
    foodRepository.dailyTotals(db, addDays(day, -7), addDays(day, -1)),
    bodyWeightRepository.list(db, addDays(day, -30)),
    bodyWeightRepository.latest(db),
  ]);
  const insights = await currentInsights(db, profile).catch(() => []);
  const { start, end } = weekBounds(0);
  const volume = await volumeFor(db, start, end).catch(() => []);
  const lifts = await recentExercises(db, 8).catch(() => []);
  const strengthTrends = lifts
    .map((h) => ({ exercise: h.name, trend: strengthTrend(h, now) }))
    .filter((x): x is { exercise: string; trend: { pct: number; weeks: number } } => x.trend !== null)
    .slice(0, 5)
    .map((x) => ({ exercise: x.exercise, pct: x.trend.pct }));
  const activePlanId = await planRepository.getActivePlanId(db);
  const plan = activePlanId ? await planRepository.get(db, activePlanId) : null;

  const targets = {
    calories: profile.calorieTarget,
    proteinG: profile.proteinTargetG,
    carbsG: profile.carbsTargetG,
    fatG: profile.fatTargetG,
  };

  return {
    day,
    person: {
      name: profile.name,
      age: ageFromBirthYear(profile.birthYear, now),
      sex: profile.sex,
      heightCm: profile.heightCm,
      weightKg: latest?.weightKg ?? null,
      weightOn: latest?.measuredOn ?? null,
      targetWeightKg: profile.targetWeightKg,
      weightChange30dKg:
        weights.length >= 2 ? Math.round((weights[weights.length - 1].weightKg - weights[0].weightKg) * 10) / 10 : null,
    },
    training: {
      goal: profile.goal,
      experience: profile.experience,
      equipment: profile.equipment,
      daysPerWeek: profile.daysPerWeek,
      planName: plan?.name ?? null,
      focusAreas: profile.focusAreas,
      workoutsThisWeek,
      workoutsLast4Weeks,
      lastWorkout: last ? { name: last.name, startedAt: last.startedAt, sets: last.completedSets } : null,
    },
    today: { intake, targets, waterMl, waterTargetMl },
    last7: {
      daysLogged: food7.length,
      avgCalories: avg(food7.map((d) => d.calories)),
      avgProteinG: avg(food7.map((d) => d.proteinG)),
      avgCarbsG: avg(food7.map((d) => d.carbsG)),
      avgFatG: avg(food7.map((d) => d.fatG)),
    },
    guide: dailyGuide({ intake, targets, waterMl, waterTargetMl, workoutsThisWeek, daysPerWeek: profile.daysPerWeek }),
    insightKeys: insights.map((i) => i.id),
    weeklySetsByMuscle: Object.fromEntries(volume.filter((v) => v.sets > 0).map((v) => [v.muscle, v.sets])),
    strengthTrends,
  };
}

/**
 * Minimal, anonymous context for the AI coach: no name, no dates of birth,
 * no free-text history. Sent only when the user asks the coach something.
 */
export function coachSummaryFrom(s: UserSnapshot): CoachSummary {
  return {
    goal: s.training.goal,
    experience: s.training.experience,
    daysPerWeek: s.training.daysPerWeek,
    workoutsLast4Weeks: s.training.workoutsLast4Weeks,
    weeklySetsByMuscle: s.weeklySetsByMuscle,
    avgProteinG: s.last7.avgProteinG,
    proteinTargetG: s.today.targets.proteinG,
    weightChange30dKg: s.person.weightChange30dKg,
    strengthTrends: s.strengthTrends,
    insightKeys: s.insightKeys,
    today: {
      calories: Math.round(s.today.intake.calories),
      proteinG: Math.round(s.today.intake.proteinG),
      carbsG: Math.round(s.today.intake.carbsG),
      fatG: Math.round(s.today.intake.fatG),
      waterMl: s.today.waterMl,
      targets: s.today.targets,
    },
    body: {
      age: s.person.age,
      sex: s.person.sex,
      heightCm: s.person.heightCm,
      weightKg: s.person.weightKg,
      targetWeightKg: s.person.targetWeightKg,
    },
  };
}
