import { MIGRATIONS, migrate } from '../migrations';
import { foodRepository, sumEntries } from '../../repositories/foodRepository';
import { dashboardRepository } from '../../repositories/dashboardRepository';
import { createTestDb } from './nodeSqliteDb';

describe('unknown macros', () => {
  it('turns old quick adds (0 carbs/fat, no food) into unknown values when upgrading', async () => {
    const db = createTestDb();
    await db.execAsync('PRAGMA foreign_keys = ON;');
    for (let v = 0; v < 7; v++) await db.execAsync(MIGRATIONS[v]);
    await db.execAsync('PRAGMA user_version = 7');
    const ins = `INSERT INTO food_entries (id, eaten_on, meal, food_id, name, servings, calories, protein_g, carbs_g, fat_g, created_at)
      VALUES (?, '2026-11-27', 'lunch', NULL, ?, 1, ?, ?, ?, ?, '2026-11-27T12:00:00Z')`;
    await db.runAsync(ins, ['q1', 'Quick add', 500, 0, 0, 0]);
    await db.runAsync(ins, ['q2', 'Quick add', 300, 20, 0, 0]);
    await db.runAsync(ins, ['m1', 'Shake', 150, 30, 5, 2]);
    await migrate(db);
    const byId = Object.fromEntries((await foodRepository.entriesForDay(db, '2026-11-27')).map((e) => [e.id, e]));
    expect(byId.q1).toMatchObject({ calories: 500, proteinG: null, carbsG: null, fatG: null });
    expect(byId.q2).toMatchObject({ proteinG: 20, carbsG: null, fatG: null });
    expect(byId.m1).toMatchObject({ proteinG: 30, carbsG: 5, fatG: 2 });

    const totals = sumEntries(Object.values(byId));
    expect(totals).toMatchObject({ calories: 950, proteinG: 50, carbsG: 5, fatG: 2 });
    expect(totals.incomplete).toEqual(['protein', 'carbs', 'fat']);
    expect((await dashboardRepository.nutritionTotals(db, '2026-11-27')).incomplete).toEqual(['protein', 'carbs', 'fat']);

    // Halving keeps unknown values unknown.
    await foodRepository.updateEntryServings(db, 'q1', 0.5);
    expect((await foodRepository.entriesForDay(db, '2026-11-27')).find((e) => e.id === 'q1')).toMatchObject({ calories: 250, carbsG: null });
    expect(await foodRepository.copyDay(db, '2026-11-27', '2026-11-28')).toBe(3);
    expect((await foodRepository.dailyTotals(db, '2026-11-28', '2026-11-28'))[0]).toMatchObject({ carbsG: 5, fatG: 2 });
    db.close();
  });
});
