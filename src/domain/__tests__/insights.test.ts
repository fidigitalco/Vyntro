import { buildInsights, isStalled, strengthTrend, type ExerciseHistory, type InsightInputs } from '../insights';
import { weeklyVolume } from '../volume';

const now = new Date('2026-11-27T12:00:00Z'); // a Friday
const daysAgo = (n: number) => new Date(now.getTime() - n * 86400000).toISOString();
const session = (ago: number, weight: number, reps: number[]) => ({ date: daysAgo(ago), sets: reps.map((r) => ({ weightKg: weight, reps: r, rpe: null })) });

const base: InsightInputs = {
  now,
  weekday: 4,
  daysPerWeekTarget: 3,
  workoutsThisWeek: 1,
  trainingDaysLast7: 2,
  volumeThisWeek: weeklyVolume([]),
  focusAreas: [],
  proteinTarget: 150,
  proteinRecentDays: [],
  weights30d: [],
  exercises: [],
};
const keys = (i: InsightInputs) => buildInsights(i).map((x) => x.key);

describe('strength insights', () => {
  const squat: ExerciseHistory = {
    exerciseId: 'back_squat',
    name: 'Squat',
    sessions: [session(1, 100, [5, 5, 5]), session(14, 95, [5, 5, 5]), session(29, 90, [5, 5, 5])],
  };

  it('detects a real estimated-1RM increase against a session 3–6 weeks earlier', () => {
    expect(strengthTrend(squat, now)).toEqual({ pct: 11, weeks: 4 });
    expect(keys({ ...base, exercises: [squat] })).toContain('insights.strengthUp');
  });

  it('ignores stale histories and missing baselines', () => {
    expect(strengthTrend({ ...squat, sessions: [session(20, 100, [5])] }, now)).toBeNull();
    expect(strengthTrend({ ...squat, sessions: [session(1, 100, [5]), session(5, 95, [5])] }, now)).toBeNull();
  });

  it('flags a plateau only when load and reps did not improve over 3 sessions', () => {
    const flat: ExerciseHistory = { exerciseId: 'b', name: 'Bench', sessions: [session(1, 80, [8, 8, 7]), session(4, 80, [8, 8, 8]), session(8, 80, [8, 8, 7])] };
    expect(isStalled(flat)).toBe(true);
    const repsUp: ExerciseHistory = { ...flat, sessions: [session(1, 80, [9, 8, 8]), session(4, 80, [8, 8, 8]), session(8, 80, [8, 8, 7])] };
    expect(isStalled(repsUp)).toBe(false);
  });
});

describe('protein insights', () => {
  it('only judges logged days', () => {
    expect(keys({ ...base, proteinRecentDays: [{ day: 'a', proteinG: 100 }] })).not.toContain('insights.proteinBelow');
    expect(keys({ ...base, proteinRecentDays: [{ day: 'a', proteinG: 100 }, { day: 'b', proteinG: 90 }, { day: 'c', proteinG: 120 }] })).toContain('insights.proteinBelow');
    expect(keys({ ...base, proteinRecentDays: [{ day: 'a', proteinG: 150 }, { day: 'b', proteinG: 160 }] })).toContain('insights.proteinMet');
  });

  it('says nothing about protein without a target', () => {
    const k = keys({ ...base, proteinTarget: null, proteinRecentDays: [{ day: 'a', proteinG: 10 }, { day: 'b', proteinG: 10 }] });
    expect(k.some((x) => x.startsWith('insights.protein'))).toBe(false);
  });
});

describe('weekly and balance insights', () => {
  it('reports a met weekly target and a lagging week', () => {
    expect(keys({ ...base, workoutsThisWeek: 3 })).toContain('insights.weekTargetMet');
    expect(keys({ ...base, workoutsThisWeek: 0 })).toContain('insights.weekBehind');
  });

  it('prefers a low-volume focus muscle', () => {
    const vol = weeklyVolume([
      { exerciseId: 'bench', exerciseName: 'Bench', primaryMuscle: 'chest', secondaryMuscles: [], workoutId: 'w', completed: true, isWarmup: false },
    ]);
    const ins = buildInsights({ ...base, volumeThisWeek: vol, focusAreas: ['glutes'] }).find((x) => x.key === 'insights.lowVolume');
    expect(ins?.params?.muscle).toBe('glutes');
  });

  it('needs enough weigh-ins over at least two weeks for a weight trend', () => {
    const w = (d: number, kg: number) => ({ day: daysAgo(d).slice(0, 10), kg });
    expect(keys({ ...base, weights30d: [w(10, 80), w(5, 79.5), w(1, 79)] })).not.toContain('insights.weightChange');
    expect(keys({ ...base, weights30d: [w(20, 80), w(14, 79.6), w(7, 79.3), w(1, 79)] })).toContain('insights.weightChange');
  });
});
