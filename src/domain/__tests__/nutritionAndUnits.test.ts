import { estimateTargets, bmrMifflinStJeor } from '../nutritionTargets';
import { parseDecimal, toDisplayWeight, fromDisplayWeight, toDisplayLength } from '../units';

describe('estimateTargets', () => {
  const base = { goal: 'build_muscle' as const, daysPerWeek: 4, weightKg: 80, heightCm: 180, age: 30, sex: 'male' as const };

  it('computes Mifflin–St Jeor BMR', () => {
    expect(bmrMifflinStJeor(80, 180, 30, 'male')).toBe(1780);
    expect(bmrMifflinStJeor(80, 180, 30, 'female')).toBe(1614);
    expect(bmrMifflinStJeor(80, 180, 30, null)).toBe(1697);
  });

  it('produces rounded calories and macros that roughly add up', () => {
    const t = estimateTargets(base);
    expect(t.calories).toBe(3050); // 1780 * 1.55 * 1.1 = 3034.9 → 3050
    expect(t.proteinG).toBe(145); // 80 * 1.8 = 144 → 145
    const kcalFromMacros = t.proteinG! * 4 + t.carbsG! * 4 + t.fatG! * 9;
    expect(Math.abs(kcalFromMacros - t.calories!)).toBeLessThan(30);
    expect(t.usedSexNeutralFormula).toBe(false);
  });

  it('flags the sex-neutral formula when sex is skipped', () => {
    expect(estimateTargets({ ...base, sex: null }).usedSexNeutralFormula).toBe(true);
  });

  it('returns protein only when height/age are missing', () => {
    const t = estimateTargets({ ...base, heightCm: null });
    expect(t.calories).toBeNull();
    expect(t.proteinG).toBe(145);
  });

  it('returns nothing without body weight', () => {
    const t = estimateTargets({ ...base, weightKg: null });
    expect(t.calories).toBeNull();
    expect(t.proteinG).toBeNull();
  });
});

describe('units', () => {
  it('parses decimals with dot or comma and validates range', () => {
    expect(parseDecimal('72.5')).toBe(72.5);
    expect(parseDecimal('72,5')).toBe(72.5);
    expect(parseDecimal(' 80 ')).toBe(80);
    expect(parseDecimal('')).toBeNull();
    expect(parseDecimal('abc')).toBeNull();
    expect(parseDecimal('1.2.3')).toBeNull();
    expect(parseDecimal('-5')).toBeNull();
    expect(parseDecimal('500', { max: 400 })).toBeNull();
  });

  it('round-trips weight between units', () => {
    expect(toDisplayWeight(100, 'imperial')).toBe(220.5);
    expect(fromDisplayWeight(220.462, 'imperial')).toBeCloseTo(100, 2);
    expect(toDisplayWeight(100, 'metric')).toBe(100);
    expect(toDisplayLength(180, 'imperial')).toBe(70.9);
  });
});
