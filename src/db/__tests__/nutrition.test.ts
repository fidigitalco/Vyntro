/**
 * @jest-environment node
 */
import { foodRepository, sumEntries } from '../../repositories/foodRepository';
import { dashboardRepository } from '../../repositories/dashboardRepository';
import { migrate } from '../migrations';
import { createTestDb } from './nodeSqliteDb';

// eslint-disable-next-line @typescript-eslint/no-require-imports -- jest.mock factories can't use imports
jest.mock('expo-crypto', () => ({ randomUUID: () => require('node:crypto').randomUUID() }));

const chicken = { name: 'Chicken breast (cooked)', servingSize: 100, servingUnit: 'g', calories: 165, proteinG: 31, carbsG: 0, fatG: 3.6 };

async function setup() {
  const db = createTestDb();
  await migrate(db);
  return db;
}

describe('food diary', () => {
  it('snapshots entry totals as per-serving × servings and sums a day', async () => {
    const db = await setup();
    const food = await foodRepository.createFood(db, chicken);
    await foodRepository.addEntry(db, { day: '2026-11-27', meal: 'lunch', foodId: food.id, name: food.name, servings: 1.5, perServing: food });
    await foodRepository.addEntry(db, {
      day: '2026-11-27',
      meal: 'snacks',
      foodId: null,
      name: 'Protein shake',
      servings: 1,
      perServing: { calories: 120, proteinG: 24, carbsG: 3, fatG: 1.5 },
    });
    const entries = await foodRepository.entriesForDay(db, '2026-11-27');
    expect(entries[0]).toMatchObject({ calories: 247.5, proteinG: 46.5, fatG: 5.4 });
    const t = sumEntries(entries);
    expect(t.proteinG).toBeCloseTo(70.5);
    expect(t.calories).toBeCloseTo(367.5);
    const dash = await dashboardRepository.nutritionTotals(db, '2026-11-27');
    expect(dash.proteinG).toBeCloseTo(70.5);
    expect(dash.entries).toBe(2);
    db.close();
  });

  it('editing or deleting a food does not change past entries', async () => {
    const db = await setup();
    const food = await foodRepository.createFood(db, chicken);
    await foodRepository.addEntry(db, { day: '2026-11-26', meal: 'dinner', foodId: food.id, name: food.name, servings: 1, perServing: food });
    await foodRepository.updateFood(db, food.id, { ...chicken, proteinG: 40 });
    await foodRepository.deleteFood(db, food.id);
    const [e] = await foodRepository.entriesForDay(db, '2026-11-26');
    expect(e.proteinG).toBe(31);
    expect(e.foodId).toBeNull();
    db.close();
  });

  it('rescales an entry when servings change', async () => {
    const db = await setup();
    await foodRepository.addEntry(db, { day: '2026-11-27', meal: 'breakfast', foodId: null, name: 'Oats', servings: 1, perServing: { calories: 150, proteinG: 5, carbsG: 27, fatG: 3 } });
    const [e] = await foodRepository.entriesForDay(db, '2026-11-27');
    await foodRepository.updateEntryServings(db, e.id, 2);
    const [after] = await foodRepository.entriesForDay(db, '2026-11-27');
    expect(after).toMatchObject({ servings: 2, calories: 300, proteinG: 10, carbsG: 54 });
    db.close();
  });

  it('tracks recent and favorite foods', async () => {
    const db = await setup();
    const a = await foodRepository.createFood(db, chicken);
    const b = await foodRepository.createFood(db, { ...chicken, name: 'Greek yogurt', isFavorite: true });
    await foodRepository.addEntry(db, { day: '2026-11-27', meal: 'lunch', foodId: a.id, name: a.name, servings: 1, perServing: a });
    expect((await foodRepository.recentFoods(db)).map((f) => f.id)).toEqual([a.id]);
    expect((await foodRepository.favoriteFoods(db)).map((f) => f.id)).toEqual([b.id]);
    db.close();
  });

  it('validates input', async () => {
    const db = await setup();
    await expect(foodRepository.createFood(db, { ...chicken, servingSize: 0 })).rejects.toThrow(/Serving size/);
    await expect(foodRepository.createFood(db, { ...chicken, proteinG: -1 })).rejects.toThrow(/Protein/);
    await expect(
      foodRepository.addEntry(db, { day: '2026-11-27', meal: 'lunch', foodId: null, name: 'x', servings: 0, perServing: chicken }),
    ).rejects.toThrow(/Servings/);
    db.close();
  });

  it('aggregates daily totals over a range', async () => {
    const db = await setup();
    for (const day of ['2026-11-25', '2026-11-27']) {
      await foodRepository.addEntry(db, { day, meal: 'lunch', foodId: null, name: 'Meal', servings: 1, perServing: { calories: 500, proteinG: 40, carbsG: 50, fatG: 15 } });
    }
    const t = await foodRepository.dailyTotals(db, '2026-11-21', '2026-11-27');
    expect(t.map((d) => [d.day, d.proteinG])).toEqual([
      ['2026-11-25', 40],
      ['2026-11-27', 40],
    ]);
    db.close();
  });
});
