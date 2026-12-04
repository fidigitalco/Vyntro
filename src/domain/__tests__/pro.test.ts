import { canAdd, limitsFor, PRO_LIST_PRICES_USD, remaining, TIER_LIMITS, usageMonth, yearlyValue } from '../pro';

describe('yearlyValue', () => {
  it('computes the monthly equivalent and saving of the yearly plan', () => {
    expect(yearlyValue(PRO_LIST_PRICES_USD.monthly, PRO_LIST_PRICES_USD.yearly)).toEqual({ perMonth: 1.66, savePct: 44 });
  });
});

describe('package limits', () => {
  it('matches the pricing plan', () => {
    expect(PRO_LIST_PRICES_USD).toEqual({ monthly: 2.99, yearly: 19.99, lifetime: 49.99 });
    expect(TIER_LIMITS.free).toMatchObject({ plans: 1, historyDays: 30, measurementDays: 3, progressPhotos: 5, aiCoachPerMonth: 5, foodScansPerMonth: 5, advancedStats: false });
    expect(TIER_LIMITS.pro).toMatchObject({ historyDays: null, progressPhotos: 200, aiCoachPerMonth: 100, foodScansPerMonth: 100, advancedStats: true });
    expect(TIER_LIMITS.lifetime).toMatchObject({ historyDays: null, progressPhotos: 100, aiCoachPerMonth: 20, foodScansPerMonth: 20, advancedStats: true });
  });

  it('gives paid tiers unlimited plans and measurements but always a monthly AI cap', () => {
    for (const tier of ['pro', 'lifetime'] as const) {
      expect(canAdd(10_000, limitsFor(tier).plans)).toBe(true);
      expect(canAdd(10_000, limitsFor(tier).measurementDays)).toBe(true);
      expect(Number.isFinite(limitsFor(tier).aiCoachPerMonth)).toBe(true);
    }
    expect(canAdd(0, limitsFor('free').plans)).toBe(true);
    expect(canAdd(1, limitsFor('free').plans)).toBe(false);
  });

  it('counts what is left and keys usage by calendar month', () => {
    expect(remaining(3, 5)).toBe(2);
    expect(remaining(7, 5)).toBe(0);
    expect(usageMonth(new Date(2026, 0, 31))).toBe('2026-01');
    expect(usageMonth(new Date(2026, 11, 1))).toBe('2026-12');
  });
});
