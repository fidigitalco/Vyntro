import { GENERIC_FOODS } from '../foods';

/** Alcohol supplies ~7 kcal/g, which the 4/4/9 Atwater check does not model. */
const ALCOHOLIC = new Set(['beer', 'wine_red']);

describe('GENERIC_FOODS', () => {
  it('has a reasonable number of foods', () => {
    expect(GENERIC_FOODS.length).toBeGreaterThanOrEqual(100);
  });

  it('has unique snake_case ids', () => {
    const ids = GENERIC_FOODS.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z][a-z0-9]*(_[a-z0-9]+)*$/);
  });

  it.each(GENERIC_FOODS.map((f) => [f.id, f] as const))('%s has all 4 names', (_id, f) => {
    for (const lang of ['en', 'ru', 'az', 'tr'] as const) {
      expect(f.names[lang].trim().length).toBeGreaterThan(0);
    }
  });

  it.each(GENERIC_FOODS.map((f) => [f.id, f] as const))('%s has lowercase aliases', (_id, f) => {
    for (const a of f.aliases) {
      expect(a.trim().length).toBeGreaterThan(0);
      expect(a).toBe(a.toLowerCase());
    }
  });

  it.each(GENERIC_FOODS.map((f) => [f.id, f] as const))('%s has plausible per-100g values', (_id, f) => {
    const { kcal, protein, carbs, fat } = f.per100g;
    expect(kcal).toBeGreaterThanOrEqual(0);
    expect(kcal).toBeLessThanOrEqual(900);
    for (const m of [protein, carbs, fat]) {
      expect(m).toBeGreaterThanOrEqual(0);
      expect(m).toBeLessThanOrEqual(100);
    }
    expect(protein + carbs + fat).toBeLessThanOrEqual(100);

    const atwater = protein * 4 + carbs * 4 + fat * 9;
    if (ALCOHOLIC.has(f.id)) {
      // Energy from alcohol comes on top of macros.
      expect(kcal).toBeGreaterThanOrEqual(atwater);
      return;
    }
    const diff = Math.abs(atwater - kcal);
    const ok = diff <= 25 || diff <= kcal * 0.2;
    if (!ok) throw new Error(`${f.id}: kcal ${kcal} vs macros ${atwater.toFixed(1)}`);
  });

  it.each(GENERIC_FOODS.map((f) => [f.id, f] as const))('%s has valid portions', (_id, f) => {
    expect(f.portions.length).toBeGreaterThanOrEqual(1);
    for (const p of f.portions) expect(p.grams).toBeGreaterThan(0);
    const keys = f.portions.map((p) => p.key);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('includes diacritic-free aliases for search', () => {
    const byId = Object.fromEntries(GENERIC_FOODS.map((f) => [f.id, f]));
    expect(byId.qatiq.aliases).toContain('qatiq');
    expect(byId.cottage_cheese_5.aliases).toContain('kesmik');
    expect(byId.chicken_breast_cooked.aliases).toContain('tavuk gogsu');
    expect(byId.buckwheat_cooked.aliases).toContain('гречка');
  });
});
