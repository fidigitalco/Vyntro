import type { TKey } from '../i18n/en';
import type { Params } from '../i18n/types';
import type { MuscleGroup } from './models';
import type { SessionPerformance } from './progression';
import type { MuscleVolume } from './volume';
import { estimateOneRepMax } from './workoutStats';

/**
 * Data-driven insights. Every insight is derived from the user's own logged
 * data and phrased cautiously — no generic motivation, no medical or recovery
 * claims. Pure functions; text is a translation key + params.
 */

export type InsightTone = 'positive' | 'neutral' | 'attention';

export interface Insight {
  id: string;
  key: TKey;
  params?: Params;
  tone: InsightTone;
  /** Higher = shown first. */
  priority: number;
}

export interface ExerciseHistory {
  exerciseId: string;
  name: string;
  /** Most recent first. */
  sessions: SessionPerformance[];
}

export interface InsightInputs {
  now: Date;
  /** 0 = Monday … 6 = Sunday. */
  weekday: number;
  daysPerWeekTarget: number;
  workoutsThisWeek: number;
  /** Local days (YYYY-MM-DD) with a completed workout in the last 7 days, including today. */
  trainingDaysLast7: number;
  volumeThisWeek: MuscleVolume[];
  focusAreas: MuscleGroup[];
  proteinTarget: number | null;
  /** Protein per logged day for the last 3 full days (most recent first); days without entries omitted. */
  proteinRecentDays: { day: string; proteinG: number }[];
  /** Body weight entries in the last 30 days, oldest first. */
  weights30d: { day: string; kg: number }[];
  exercises: ExerciseHistory[];
}

const DAY = 86400000;

const bestE1rm = (s: SessionPerformance) => Math.max(0, ...s.sets.map((x) => estimateOneRepMax(x.weightKg, x.reps) ?? 0));
const topWeight = (s: SessionPerformance) => Math.max(0, ...s.sets.map((x) => x.weightKg));
const totalReps = (s: SessionPerformance) => s.sets.reduce((n, x) => n + x.reps, 0);

/** Estimated-1RM change versus the closest session 21–42 days earlier. */
export function strengthTrend(h: ExerciseHistory, now: Date): { pct: number; weeks: number } | null {
  const latest = h.sessions[0];
  if (!latest || Date.parse(latest.date) < now.getTime() - 14 * DAY) return null;
  const latestE = bestE1rm(latest);
  if (latestE <= 0) return null;
  const base = h.sessions.find((s) => {
    const age = Date.parse(latest.date) - Date.parse(s.date);
    return age >= 21 * DAY && age <= 42 * DAY;
  });
  if (!base) return null;
  const baseE = bestE1rm(base);
  if (baseE <= 0) return null;
  const weeks = Math.round((Date.parse(latest.date) - Date.parse(base.date)) / (7 * DAY));
  return { pct: Math.round(((latestE - baseE) / baseE) * 100), weeks };
}

/** Same top load and no more total reps across the last 3 sessions. */
export function isStalled(h: ExerciseHistory): boolean {
  const [a, b, c] = h.sessions;
  if (!a || !b || !c) return false;
  const w = topWeight(a);
  if (w <= 0 || topWeight(b) !== w || topWeight(c) !== w) return false;
  return totalReps(a) <= totalReps(c);
}

export function buildInsights(d: InsightInputs): Insight[] {
  const out: Insight[] = [];

  // Consistency this week.
  if (d.workoutsThisWeek >= d.daysPerWeekTarget && d.daysPerWeekTarget > 0) {
    out.push({ id: 'week-done', key: 'insights.weekTargetMet', params: { count: d.workoutsThisWeek }, tone: 'positive', priority: 60 });
  } else if (d.weekday >= 3 && d.workoutsThisWeek < Math.floor((d.daysPerWeekTarget * (d.weekday + 1)) / 7)) {
    out.push({
      id: 'week-behind',
      key: 'insights.weekBehind',
      params: { done: d.workoutsThisWeek, target: d.daysPerWeekTarget },
      tone: 'attention',
      priority: 55,
    });
  }

  // Many consecutive training days — informational, not a recovery claim.
  if (d.trainingDaysLast7 >= 6) {
    out.push({ id: 'many-days', key: 'insights.manyTrainingDays', params: { count: d.trainingDaysLast7 }, tone: 'neutral', priority: 50 });
  }

  // Protein: only judged on days that were actually logged.
  if (d.proteinTarget && d.proteinRecentDays.length >= 2) {
    const below = d.proteinRecentDays.filter((x) => x.proteinG < d.proteinTarget! * 0.9);
    if (below.length === d.proteinRecentDays.length) {
      out.push({ id: 'protein-low', key: 'insights.proteinBelow', params: { count: below.length }, tone: 'attention', priority: 70 });
    } else if (below.length === 0) {
      out.push({ id: 'protein-ok', key: 'insights.proteinMet', params: { count: d.proteinRecentDays.length }, tone: 'positive', priority: 40 });
    }
  }

  // Muscle balance — only once the week is under way and something was trained.
  const trainedSets = d.volumeThisWeek.reduce((n, m) => n + m.sets, 0);
  if (d.weekday >= 3 && trainedSets > 0) {
    const low = d.volumeThisWeek
      .filter((m) => m.level === 'none' || m.level === 'low')
      .sort((a, b) => Number(d.focusAreas.includes(b.muscle)) - Number(d.focusAreas.includes(a.muscle)) || a.sets - b.sets);
    if (low.length) {
      out.push({
        id: `low-${low[0].muscle}`,
        key: 'insights.lowVolume',
        params: { muscle: low[0].muscle, sets: low[0].sets },
        tone: 'attention',
        priority: d.focusAreas.includes(low[0].muscle) ? 65 : 45,
      });
    }
  }

  // Strength trends and plateaus from the user's own sessions.
  for (const h of d.exercises) {
    const trend = strengthTrend(h, d.now);
    if (trend && trend.pct >= 5) {
      out.push({ id: `up-${h.exerciseId}`, key: 'insights.strengthUp', params: { exercise: h.name, exerciseId: h.exerciseId, pct: trend.pct, weeks: trend.weeks }, tone: 'positive', priority: 58 + Math.min(trend.pct, 20) / 10 });
    } else if (isStalled(h)) {
      out.push({ id: `stall-${h.exerciseId}`, key: 'insights.stalled', params: { exercise: h.name, exerciseId: h.exerciseId }, tone: 'neutral', priority: 48 });
    }
  }

  // Body-weight trend: needs enough entries to be meaningful.
  if (d.weights30d.length >= 4) {
    const first = d.weights30d[0];
    const last = d.weights30d[d.weights30d.length - 1];
    const days = Math.round((Date.parse(last.day) - Date.parse(first.day)) / DAY);
    if (days >= 14) {
      const diff = Math.round((last.kg - first.kg) * 10) / 10;
      out.push({ id: 'weight-trend', key: diff === 0 ? 'insights.weightStable' : 'insights.weightChange', params: { kg: diff, days }, tone: 'neutral', priority: 35 });
    }
  }

  return out.sort((a, b) => b.priority - a.priority);
}
