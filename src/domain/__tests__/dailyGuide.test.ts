import { dailyGuide, proteinIdeas } from '../dailyGuide';

const base = {
  intake: { calories: 0, proteinG: 0, carbsG: 0, fatG: 0, entries: 0 },
  targets: { calories: 2500, proteinG: 150, carbsG: 300, fatG: 70 },
  waterMl: 0,
  waterTargetMl: 2500,
  workoutsThisWeek: 1,
  daysPerWeek: 3,
};

describe('daily guide', () => {
  it('tells what is left for the day', () => {
    const tips = dailyGuide({ ...base, intake: { calories: 1500, proteinG: 90, carbsG: 150, fatG: 40, entries: 3 }, waterMl: 1000 });
    expect(tips).toEqual([
      { key: 'proteinLeft', tone: 'attention', params: { grams: 60 } },
      { key: 'caloriesLeft', tone: 'neutral', params: { kcal: 1000 } },
      { key: 'waterLeft', tone: 'neutral', params: { ml: 1500 } },
      { key: 'trainingLeft', tone: 'neutral', params: { count: 2 } },
    ]);
  });

  it('flags overshoots and celebrates reached targets', () => {
    const tips = dailyGuide({
      ...base,
      intake: { calories: 3000, proteinG: 160, carbsG: 400, fatG: 100, entries: 5 },
      waterMl: 2600,
      workoutsThisWeek: 3,
    });
    expect(tips.map((t) => t.key)).toEqual(['proteinDone', 'caloriesOver', 'carbsOver', 'fatOver', 'waterDone', 'trainingDone']);
    expect(tips.find((t) => t.key === 'caloriesOver')?.params).toEqual({ kcal: 500 });
  });

  it('asks for targets when none are set and notes an empty day', () => {
    const keys = dailyGuide({ ...base, targets: { calories: null, proteinG: null, carbsG: null, fatG: null } }).map((t) => t.key);
    expect(keys).toEqual(['nothingLogged', 'noTargets', 'waterLeft', 'trainingLeft']);
  });

  it('suggests realistic protein portions', () => {
    expect(proteinIdeas(3)).toEqual([]);
    const ideas = proteinIdeas(40);
    expect(ideas).toHaveLength(3);
    expect(ideas[0].food.id).toBe('chicken_breast_cooked');
    expect(ideas[0].grams).toBe(130); // 40 g / 31 g per 100 g ≈ 129 g
    for (const i of proteinIdeas(300)) expect(i.grams).toBeLessThanOrEqual(Math.max(i.food.portions[0].grams * 2, 100));
  });
});
