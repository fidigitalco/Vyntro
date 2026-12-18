import { EXERCISE_SEED } from '../../data/exercises';
import { formatCardioSet, fromDisplayDistance, toDisplayDistance } from '../cardio';
import { defaultTargets } from '../defaults';
import { HEALTH_ACTIVITY, workoutActivity } from '../healthSync';
import type { Exercise } from '../models';
import { suggestNext } from '../progression';
import { exerciseVolume, workoutTotals } from '../workoutStats';

const ex = (id: string): Exercise => ({ ...EXERCISE_SEED.find((e) => e.id === id)!, isCustom: false, imageRef: null });
const done = (id: string) => ({ exercise: ex(id), sets: [{ completed: true }] });

describe('cardio', () => {
  it('lists running, cycling, rowing and more as cardio', () => {
    const cardio = EXERCISE_SEED.filter((e) => e.loadType === 'cardio').map((e) => e.id);
    expect(cardio).toEqual(expect.arrayContaining(['running', 'cycling', 'rowing_machine', 'swimming', 'jump_rope']));
  });

  it('shows minutes and distance, in miles for imperial', () => {
    expect(formatCardioSet({ weightKg: 5, reps: 30 }, { distance: 'km' })).toBe('5 km · 30 min');
    expect(formatCardioSet({ weightKg: 0, reps: 20 }, { distance: 'km' })).toBe('20 min');
    expect(toDisplayDistance(fromDisplayDistance(3.1, 'mi'), 'mi')).toBeCloseTo(3.1);
  });

  it('is not counted as lifting volume or reps, and gets no load suggestion', () => {
    const stat = { exerciseId: 'running', name: 'Running', loadType: 'cardio' as const, sets: [{ weightKg: 5, reps: 30, completed: true, isWarmup: false }] };
    expect(exerciseVolume(stat)).toBe(0);
    expect(workoutTotals([stat], '2026-01-01T10:00:00Z', '2026-01-01T10:30:00Z')).toMatchObject({ volumeKg: 0, totalReps: 0, workingSets: 1 });
    const s = suggestNext({ target: { sets: 1, repMin: 20, repMax: 30 }, loadType: 'cardio', incrementKg: 0.5, history: [{ date: '2026-01-01', sets: [{ weightKg: 5, reps: 30, rpe: null }] }] } as never);
    expect(s.kind).toBe('no_history');
  });

  it('starts as one block of 20–30 minutes', () => {
    expect(defaultTargets(ex('cycling'))).toMatchObject({ targetSets: 1, repMin: 20, repMax: 30 });
  });

  it('records the right kind of workout in Apple Health', () => {
    expect(workoutActivity([done('running')])).toBe('running');
    expect(workoutActivity([done('running'), done('cycling')])).toBe('mixedCardio');
    expect(workoutActivity([done('running'), done('bench_press')])).toBe('strength');
    expect(workoutActivity([done('cycling'), { exercise: ex('bench_press'), sets: [{ completed: false }] }])).toBe('cycling');
    expect(HEALTH_ACTIVITY.strength).toBe(50);
  });
});
