import {
  estimateOneRepMax,
  exerciseBest,
  findPersonalRecords,
  summarySentence,
  workoutTotals,
  type StatExercise,
} from '../workoutStats';
import { translateFor } from '../../i18n';

const set = (weightKg: number, reps: number, completed = true, isWarmup = false) => ({ weightKg, reps, completed, isWarmup });
const bench = (sets: ReturnType<typeof set>[]): StatExercise => ({ exerciseId: 'bench', name: 'Bench', loadType: 'weighted', sets });

describe('estimateOneRepMax', () => {
  it('uses Epley within 1–12 reps only', () => {
    expect(estimateOneRepMax(100, 1)).toBe(100);
    expect(estimateOneRepMax(100, 5)).toBe(116.7);
    expect(estimateOneRepMax(100, 13)).toBeNull();
    expect(estimateOneRepMax(0, 5)).toBeNull();
  });
});

describe('workoutTotals', () => {
  it('ignores warm-ups and unfinished sets, and excludes assisted volume', () => {
    const assisted: StatExercise = { exerciseId: 'ap', name: 'Assisted', loadType: 'assisted', sets: [set(30, 10)] };
    const t = workoutTotals(
      [bench([set(40, 10, true, true), set(60, 8), set(60, 8), set(60, 0, false)]), assisted],
      '2026-11-27T10:00:00Z',
      '2026-11-27T10:52:00Z',
    );
    expect(t).toEqual({ durationMinutes: 52, exercisesDone: 2, workingSets: 3, totalReps: 26, volumeKg: 960 });
  });
});

describe('findPersonalRecords', () => {
  it('reports PRs only against previous history', () => {
    const now = [bench([set(80, 5), set(75, 8)])];
    expect(findPersonalRecords(now, new Map())).toEqual([]);
    const prs = findPersonalRecords(now, new Map([['bench', { heaviestKg: 77.5, bestE1rm: 90, mostReps: 10 }]]));
    expect(prs.map((p) => p.kind).sort()).toEqual(['e1rm', 'heaviest']);
  });

  it('does not report a PR when performance only matches', () => {
    const now = [bench([set(80, 5)])];
    const prev = exerciseBest(bench([set(80, 5)]));
    expect(findPersonalRecords(now, new Map([['bench', prev]]))).toEqual([]);
  });

  it('uses rep PRs for pure bodyweight work', () => {
    const pu: StatExercise = { exerciseId: 'pu', name: 'Pull-Up', loadType: 'bodyweight', sets: [set(0, 9)] };
    const prs = findPersonalRecords([pu], new Map([['pu', { heaviestKg: null, bestE1rm: null, mostReps: 8 }]]));
    expect(prs).toEqual([{ exerciseId: 'pu', name: 'Pull-Up', kind: 'reps', value: 9, previous: 8 }]);
  });
});

describe('summarySentence', () => {
  it('is factual and compares with the previous session', () => {
    const t = { durationMinutes: 50, exercisesDone: 4, workingSets: 12, totalReps: 100, volumeKg: 5500 };
    const p = { durationMinutes: 48, exercisesDone: 4, workingSets: 12, totalReps: 96, volumeKg: 5000 };
    expect(summarySentence((k, pr) => translateFor('en', k, pr), t, 1, p)).toBe('12 working sets across 4 exercises in 50 min. Volume up 10% vs last time. 1 personal record.');
  });
});
