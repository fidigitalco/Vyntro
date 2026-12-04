import { PLAN_TEMPLATES } from '../../data/templates';
import { EXERCISE_SEED } from '../../data/exercises';
import { effectiveTargets, estimateTargets, weeksToTarget } from '../nutritionTargets';
import { adaptTemplate, estimateMinutes, fitToMinutes, LIMITATION_RISKS, riskyFor } from '../planAdaptation';
import { LIMITATIONS } from '../models';

const ids = new Set(EXERCISE_SEED.map((e) => e.id));

describe('plan adaptation', () => {
  it('only names exercises that exist', () => {
    for (const l of LIMITATIONS) for (const id of LIMITATION_RISKS[l]) expect(ids.has(id)).toBe(true);
  });

  it('leaves no risky exercise in any template, for every area and equipment', () => {
    for (const tpl of PLAN_TEMPLATES) {
      for (const l of LIMITATIONS) {
        const { template } = adaptTemplate(tpl, { limitations: [l], sessionMinutes: null, equipment: tpl.equipment[0] });
        for (const day of template.days) {
          expect(day.exercises.length).toBeGreaterThan(0);
          for (const e of day.exercises) expect(riskyFor(e.exerciseId, [l])).toEqual([]);
          // No exercise twice in a day after swapping.
          expect(new Set(day.exercises.map((e) => e.exerciseId)).size).toBe(day.exercises.length);
        }
      }
    }
  });

  it('swaps squats for leg press with a sore knee in the gym', () => {
    const tpl = PLAN_TEMPLATES.find((t) => t.days.some((d) => d.exercises.some((e) => e.exerciseId === 'back_squat')))!;
    const r = adaptTemplate(tpl, { limitations: ['knee'], sessionMinutes: null, equipment: 'full_gym' });
    const all = r.template.days.flatMap((d) => d.exercises.map((e) => e.exerciseId));
    expect(all).not.toContain('back_squat');
    expect(r.swapped).toBeGreaterThan(0);
  });

  it('does not change a plan when nothing is set', () => {
    const tpl = PLAN_TEMPLATES[0];
    const r = adaptTemplate(tpl, { limitations: [], sessionMinutes: null, equipment: 'full_gym' });
    expect(r.template.days).toEqual(tpl.days);
    expect(r.swapped + r.removed + r.shortened).toBe(0);
  });

  it('shortens a long day to fit the time, keeping at least 3 exercises', () => {
    const long = Array.from({ length: 7 }, (_, i) => ({ exerciseId: i % 2 ? 'lateral_raise' : 'bench_press', sets: 4, repMin: 8, repMax: 12, restSeconds: 120 }));
    expect(estimateMinutes(long)).toBeGreaterThan(60);
    const fit = fitToMinutes(long, 45);
    expect(estimateMinutes(fit)).toBeLessThanOrEqual(45);
    expect(fit.length).toBeGreaterThanOrEqual(3);
    expect(fit[0].sets).toBe(4); // the main lift keeps its sets
  });
});

describe('goal pace', () => {
  const base = { daysPerWeek: 3, weightKg: 90, heightCm: 180, age: 30, sex: 'male' as const };

  it('loses faster with a bigger deficit, never below resting needs', () => {
    const slow = estimateTargets({ ...base, goal: 'lose_fat', pace: 'slow' });
    const fast = estimateTargets({ ...base, goal: 'lose_fat', pace: 'fast' });
    expect(fast.calories!).toBeLessThan(slow.calories!);
    expect(slow.breakdown.weeklyKg).toBe(-0.25);
    expect(fast.calories!).toBeGreaterThanOrEqual(fast.breakdown.bmr! - 50);
  });

  it('caps the deficit for a small, less active person', () => {
    const t = estimateTargets({ goal: 'lose_fat', pace: 'fast', daysPerWeek: 1, weightKg: 55, heightCm: 158, age: 45, sex: 'female' });
    expect(t.breakdown.limitedByFloor).toBe(true);
    expect(t.calories!).toBeGreaterThanOrEqual(1200);
  });

  it('estimates weeks to the target weight', () => {
    expect(weeksToTarget(90, 80, -0.5)).toBe(20);
    expect(weeksToTarget(70, 75, 0.25)).toBe(20);
    expect(weeksToTarget(90, 95, -0.5)).toBeNull(); // wrong direction
    expect(weeksToTarget(null, 80, -0.5)).toBeNull();
  });
});

describe('effective targets', () => {
  it('works out carbs and fat from calories when they were never set', () => {
    expect(effectiveTargets({ calorieTarget: 2800, proteinTargetG: 145, carbsTargetG: null, fatTargetG: null })).toEqual({
      calories: 2800,
      proteinG: 145,
      fatG: 80, // 25% of 2800 / 9 ≈ 77.8 → 80
      carbsG: 375, // (2800 − 580 − 720) / 4 = 375
      derived: true,
    });
  });

  it('keeps targets set by hand', () => {
    const t = effectiveTargets({ calorieTarget: 2000, proteinTargetG: 150, carbsTargetG: 200, fatTargetG: 60 });
    expect(t).toMatchObject({ carbsG: 200, fatG: 60, derived: false });
  });
});
