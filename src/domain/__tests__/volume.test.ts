import { weeklyVolume, classifyVolume, type VolumeSetInput } from '../volume';

const bench = (workoutId: string, over: Partial<VolumeSetInput> = {}): VolumeSetInput => ({
  exerciseId: 'bench',
  exerciseName: 'Bench Press',
  primaryMuscle: 'chest',
  secondaryMuscles: ['triceps', 'shoulders'],
  workoutId,
  completed: true,
  isWarmup: false,
  ...over,
});

const byMuscle = (r: ReturnType<typeof weeklyVolume>, m: string) => r.find((x) => x.muscle === m)!;

describe('weeklyVolume', () => {
  it('counts completed working sets for the primary muscle only by default', () => {
    const r = weeklyVolume([bench('w1'), bench('w1'), bench('w1')]);
    expect(byMuscle(r, 'chest').sets).toBe(3);
    expect(byMuscle(r, 'triceps').sets).toBe(0);
  });

  it('ignores warm-ups and incomplete sets', () => {
    const r = weeklyVolume([bench('w1'), bench('w1', { isWarmup: true }), bench('w1', { completed: false })]);
    expect(byMuscle(r, 'chest').sets).toBe(1);
  });

  it('applies a fractional secondary factor when configured', () => {
    const r = weeklyVolume([bench('w1'), bench('w1')], { secondaryFactor: 0.5 });
    expect(byMuscle(r, 'triceps').sets).toBe(1);
    expect(byMuscle(r, 'triceps').contributions[0].role).toBe('secondary');
    // secondary credit does not count as a direct-training session
    expect(byMuscle(r, 'triceps').frequency).toBe(0);
  });

  it('computes frequency as distinct sessions', () => {
    const r = weeklyVolume([bench('w1'), bench('w1'), bench('w2')]);
    expect(byMuscle(r, 'chest').frequency).toBe(2);
  });

  it('lists contributing exercises so users can inspect the total', () => {
    const fly: VolumeSetInput = { ...bench('w1'), exerciseId: 'fly', exerciseName: 'Cable Fly', secondaryMuscles: [] };
    const r = weeklyVolume([bench('w1'), bench('w1'), fly]);
    expect(byMuscle(r, 'chest').contributions.map((c) => [c.exerciseName, c.sets])).toEqual([
      ['Bench Press', 2],
      ['Cable Fly', 1],
    ]);
  });

  it('returns every muscle group, even untrained ones', () => {
    const r = weeklyVolume([]);
    expect(r.length).toBe(10);
    expect(r.every((m) => m.level === 'none')).toBe(true);
  });
});

describe('classifyVolume', () => {
  it('uses configurable guidance ranges', () => {
    expect(classifyVolume(0)).toBe('none');
    expect(classifyVolume(4)).toBe('low');
    expect(classifyVolume(12)).toBe('moderate');
    expect(classifyVolume(25)).toBe('high');
    expect(classifyVolume(12, { lowBelow: 14, highAbove: 30 })).toBe('low');
  });
});
