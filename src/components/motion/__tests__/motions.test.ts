/**
 * @jest-environment node
 */
import { EXERCISE_SEED } from '../../../data/exercises';
import { MUSCLE_GROUPS, type MuscleGroup } from '../../../domain/models';
import { MOTIONS, motionFor } from '../motions';
import { cycle, drawing, HIGHLIGHT, solve } from '../rig';

const points = (m: ReturnType<typeof motionFor>, t: number) => {
  const s = solve(m, t);
  return [s.hip, s.shoulder, s.head, ...Object.values(s.near), ...Object.values(s.far)];
};

describe('exercise motions', () => {
  it('every built-in exercise has its own movement', () => {
    const missing = EXERCISE_SEED.filter((e) => !MOTIONS[e.id]).map((e) => e.id);
    expect(missing).toEqual([]);
  });

  it('keeps the figure inside the picture through the whole movement', () => {
    const out: string[] = [];
    for (const e of EXERCISE_SEED) {
      for (const t of [0, 0.25, 0.5, 0.75, 1]) {
        for (const [x, y] of points(motionFor(e), t)) {
          if (!Number.isFinite(x) || !Number.isFinite(y) || x < -6 || x > 206 || y < -4 || y > 204) out.push(`${e.id}@${t}`);
        }
      }
    }
    expect([...new Set(out)]).toEqual([]);
  });

  it('lights up the main muscle, for built-in and self-written exercises alike', () => {
    for (const e of EXERCISE_SEED) {
      const shapes = drawing(motionFor(e), 1, e.primaryMuscle, e.secondaryMuscles);
      expect(shapes.some((s) => s.color === HIGHLIGHT.primary)).toBe(true);
    }
    for (const m of MUSCLE_GROUPS as readonly MuscleGroup[]) {
      for (const equipment of ['barbell', 'dumbbell', 'machine', 'cable', 'bodyweight'] as const) {
        const motion = motionFor({ id: 'custom-x', primaryMuscle: m, equipment });
        expect(drawing(motion, 0.5, m, []).some((s) => s.color === HIGHLIGHT.primary)).toBe(true);
      }
    }
  });

  it('moves back and forth smoothly between the two positions', () => {
    expect(cycle(0)).toBe(0);
    expect(cycle(1300)).toBeCloseTo(1);
    expect(cycle(2600)).toBe(0);
    for (let ms = 0; ms < 2600; ms += 50) {
      expect(Math.abs(cycle(ms + 50) - cycle(ms))).toBeLessThan(0.15);
    }
  });
});
