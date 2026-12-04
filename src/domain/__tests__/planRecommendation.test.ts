import { recommendPlan } from '../planRecommendation';

const base = { goal: 'build_muscle' as const, experience: 'beginner' as const, daysPerWeek: 3, equipment: 'full_gym' as const };

describe('plan recommendation', () => {
  it('matches days, equipment and level', () => {
    expect(recommendPlan(base, { isPro: false }).template.id).toBe('fb3');
    expect(recommendPlan({ ...base, daysPerWeek: 2 }, { isPro: false }).template.id).toBe('fb2');
    expect(recommendPlan({ ...base, experience: 'intermediate', daysPerWeek: 4 }, { isPro: false }).template.id).toBe('ul4');
  });

  it('never suggests gym plans for bodyweight-only training', () => {
    const r = recommendPlan({ ...base, equipment: 'bodyweight', daysPerWeek: 5 }, { isPro: true });
    expect(r.template.id).toBe('bw3');
    expect(r.reasons[0]).toEqual({ key: 'daysClosest', params: { count: 3, wanted: 5 } });
  });

  it('offers Pro plans only to Pro users', () => {
    expect(recommendPlan({ ...base, equipment: 'dumbbells' }, { isPro: true }).template.id).toBe('db3');
    expect(recommendPlan({ ...base, equipment: 'dumbbells' }, { isPro: false }).template.id).toBe('bw3');
    expect(recommendPlan({ ...base, experience: 'intermediate', daysPerWeek: 5 }, { isPro: true }).template.id).toBe('pplul5');
  });
});
