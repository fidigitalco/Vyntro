import { suggestNext, type SessionPerformance, type ProgressionInput } from '../progression';

const target = { sets: 3, repMin: 8, repMax: 12 };
const session = (weight: number, reps: number[], rpe: (number | null)[] = [], date = '2026-11-20'): SessionPerformance => ({
  date,
  sets: reps.map((r, i) => ({ weightKg: weight, reps: r, rpe: rpe[i] ?? null })),
});
const input = (history: SessionPerformance[], over: Partial<ProgressionInput> = {}): ProgressionInput => ({
  target,
  loadType: 'weighted',
  incrementKg: 2.5,
  history,
  ...over,
});

describe('suggestNext', () => {
  it('returns no_history with a range-based hint when nothing is logged', () => {
    const s = suggestNext(input([]));
    expect(s.kind).toBe('no_history');
    expect(s.weightKg).toBeNull();
    expect(s.targetReps).toEqual([8, 8, 8]);
  });

  it('suggests a small increase when all sets hit the top of the range (brief example 12,12,12)', () => {
    const s = suggestNext(input([session(60, [12, 12, 12], [8, 8, 8.5])]));
    expect(s.kind).toBe('increase_load');
    expect(s.weightKg).toBe(62.5);
    expect(s.targetReps).toEqual([8, 8, 8]);
    expect(s.reasonKey).toBe('progression.topRange');
  });

  it('treats missing RPE as manageable', () => {
    expect(suggestNext(input([session(60, [12, 12, 12])])).kind).toBe('increase_load');
  });

  it('does not increase when top of range was reached at near-maximal effort', () => {
    const s = suggestNext(input([session(60, [12, 12, 12], [8, 9, 10])]));
    expect(s.kind).toBe('repeat');
    expect(s.weightKg).toBe(60);
  });

  it('repeats the load and adds reps for 10,9,8 (brief example)', () => {
    const s = suggestNext(input([session(60, [10, 9, 8])]));
    expect(s.kind).toBe('add_reps');
    expect(s.weightKg).toBe(60);
    expect(s.targetReps).toEqual([11, 10, 9]);
  });

  it('caps added reps at the top of the range', () => {
    const s = suggestNext(input([session(60, [12, 12, 11])]));
    expect(s.kind).toBe('add_reps');
    expect(s.targetReps).toEqual([12, 12, 12]);
  });

  it('requires the target number of sets at the working weight before increasing', () => {
    const s = suggestNext(input([session(60, [12, 12])]));
    expect(s.kind).toBe('repeat');
    expect(s.reasonKey).toBe('progression.fewerSets');
    expect(s.reasonParams).toEqual({ done: 2, target: 3 });
  });

  it('uses the heaviest load as the working weight (ignores lighter back-off sets)', () => {
    const last: SessionPerformance = {
      date: 'x',
      sets: [
        { weightKg: 60, reps: 12, rpe: null },
        { weightKg: 60, reps: 12, rpe: null },
        { weightKg: 50, reps: 12, rpe: null },
      ],
    };
    expect(suggestNext(input([last])).kind).toBe('repeat');
  });

  it('holds the load when reps dropped versus the previous session at the same load', () => {
    const s = suggestNext(input([session(60, [10, 9, 8]), session(60, [11, 10, 9])]));
    expect(s.kind).toBe('repeat');
    expect(s.weightKg).toBe(60);
    expect(s.reasonKey).toBe('progression.fewerReps');
  });

  it('repeats once when most sets fall below range', () => {
    const s = suggestNext(input([session(60, [7, 6, 8])]));
    expect(s.kind).toBe('repeat');
    expect(s.weightKg).toBe(60);
  });

  it('suggests a small reduction after two sessions mostly below range at the same load', () => {
    const s = suggestNext(input([session(60, [7, 6, 6]), session(60, [7, 7, 8])]));
    expect(s.kind).toBe('reduce_load');
    expect(s.weightKg).toBe(57.5);
  });

  it('reduces assistance (not adds) on assisted movements when progressing', () => {
    const s = suggestNext(input([session(20, [12, 12, 12])], { loadType: 'assisted' }));
    expect(s.kind).toBe('increase_load');
    expect(s.weightKg).toBe(17.5);
  });

  it('never suggests negative load', () => {
    const s = suggestNext(input([session(1, [5, 5, 5]), session(1, [5, 5, 5])]));
    expect(s.kind).toBe('reduce_load');
    expect(s.weightKg).toBe(0);
  });

  it('skips empty sessions when finding the last performance', () => {
    const s = suggestNext(input([{ date: 'x', sets: [] }, session(60, [12, 12, 12])]));
    expect(s.kind).toBe('increase_load');
  });
});
