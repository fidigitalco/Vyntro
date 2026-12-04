import { AppError, translate } from '../i18n';
import type { Db } from '../db/types';
import type { Food, FoodEntry, Meal } from '../domain/models';
import { nowIso } from '../lib/dates';
import { newId } from '../lib/id';

interface FoodRow {
  id: string;
  name: string;
  serving_size: number;
  serving_unit: string;
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  is_favorite: number;
  last_used_at: string | null;
}
const foodFromRow = (r: FoodRow): Food => ({
  id: r.id,
  name: r.name,
  servingSize: r.serving_size,
  servingUnit: r.serving_unit,
  calories: r.calories,
  proteinG: r.protein_g,
  carbsG: r.carbs_g,
  fatG: r.fat_g,
  isFavorite: r.is_favorite === 1,
  lastUsedAt: r.last_used_at,
});

interface EntryRow {
  id: string;
  eaten_on: string;
  meal: Meal;
  food_id: string | null;
  name: string;
  servings: number;
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
}
const entryFromRow = (r: EntryRow): FoodEntry => ({
  id: r.id,
  eatenOn: r.eaten_on,
  meal: r.meal,
  foodId: r.food_id,
  name: r.name,
  servings: r.servings,
  calories: r.calories,
  proteinG: r.protein_g,
  carbsG: r.carbs_g,
  fatG: r.fat_g,
});

export type FoodInput = Omit<Food, 'id' | 'isFavorite' | 'lastUsedAt'> & { isFavorite?: boolean };

/** Per-serving nutrition used to create a diary entry. */
export interface Nutrients {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
}

export function validateNutrients(n: Nutrients): AppError | null {
  if (!(n.calories >= 0 && n.calories <= 5000)) return new AppError('errors.caloriesPerServing');
  for (const [label, v] of [
    ['protein', n.proteinG],
    ['carbs', n.carbsG],
    ['fat', n.fatG],
  ] as const) {
    if (!(v >= 0 && v <= 500)) return new AppError('errors.macroPerServing', { label: translate(`errors.macroLabels.${label}`) });
  }
  return null;
}

export function validateFood(f: FoodInput): AppError | null {
  const name = f.name.trim();
  if (name.length < 1 || name.length > 80) return new AppError('errors.nameLength80');
  if (!(f.servingSize > 0 && f.servingSize <= 5000)) return new AppError('errors.servingSize');
  if (!f.servingUnit.trim() || f.servingUnit.length > 20) return new AppError('errors.servingUnit');
  return validateNutrients(f);
}

const r1 = (n: number) => Math.round(n * 10) / 10;

export interface DayTotals {
  day: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  entries: number;
}

export function sumEntries(entries: Pick<FoodEntry, 'calories' | 'proteinG' | 'carbsG' | 'fatG'>[]): Nutrients {
  return entries.reduce(
    (t, e) => ({ calories: t.calories + e.calories, proteinG: t.proteinG + e.proteinG, carbsG: t.carbsG + e.carbsG, fatG: t.fatG + e.fatG }),
    { calories: 0, proteinG: 0, carbsG: 0, fatG: 0 },
  );
}

export const foodRepository = {
  // ----- foods -----
  async createFood(db: Db, f: FoodInput): Promise<Food> {
    const err = validateFood(f);
    if (err) throw err;
    const id = newId();
    await db.runAsync(
      `INSERT INTO foods (id, name, serving_size, serving_unit, calories, protein_g, carbs_g, fat_g, is_favorite)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, f.name.trim(), f.servingSize, f.servingUnit.trim(), r1(f.calories), r1(f.proteinG), r1(f.carbsG), r1(f.fatG), f.isFavorite ? 1 : 0],
    );
    return (await this.getFood(db, id))!;
  },

  async updateFood(db: Db, id: string, f: FoodInput): Promise<void> {
    const err = validateFood(f);
    if (err) throw err;
    await db.runAsync(
      `UPDATE foods SET name = ?, serving_size = ?, serving_unit = ?, calories = ?, protein_g = ?, carbs_g = ?, fat_g = ?, is_favorite = ?
       WHERE id = ?`,
      [f.name.trim(), f.servingSize, f.servingUnit.trim(), r1(f.calories), r1(f.proteinG), r1(f.carbsG), r1(f.fatG), f.isFavorite ? 1 : 0, id],
    );
  },

  /**
   * Stores a built-in database food (per 100 g) as a regular food so it appears
   * in Recent and keeps a stable id. Name is saved in the current language.
   */
  async upsertGeneric(db: Db, id: string, name: string, per100g: Nutrients): Promise<Food> {
    await db.runAsync(
      `INSERT INTO foods (id, name, serving_size, serving_unit, calories, protein_g, carbs_g, fat_g, is_favorite)
       VALUES (?, ?, 100, 'g', ?, ?, ?, ?, 0)
       ON CONFLICT(id) DO UPDATE SET name = excluded.name, calories = excluded.calories, protein_g = excluded.protein_g,
         carbs_g = excluded.carbs_g, fat_g = excluded.fat_g`,
      [id, name, per100g.calories, per100g.proteinG, per100g.carbsG, per100g.fatG],
    );
    return (await this.getFood(db, id))!;
  },

  async getFood(db: Db, id: string): Promise<Food | null> {
    const r = await db.getFirstAsync<FoodRow>('SELECT * FROM foods WHERE id = ?', [id]);
    return r ? foodFromRow(r) : null;
  },

  /** Diary entries keep their snapshot; deleting a food never changes past days. */
  async deleteFood(db: Db, id: string): Promise<void> {
    await db.runAsync('DELETE FROM foods WHERE id = ?', [id]);
  },

  async setFavorite(db: Db, id: string, fav: boolean): Promise<void> {
    await db.runAsync('UPDATE foods SET is_favorite = ? WHERE id = ?', [fav ? 1 : 0, id]);
  },

  async searchFoods(db: Db, query: string): Promise<Food[]> {
    const q = query.trim();
    const rows = q
      ? await db.getAllAsync<FoodRow>('SELECT * FROM foods WHERE name LIKE ? ORDER BY is_favorite DESC, name COLLATE NOCASE LIMIT 100', [`%${q}%`])
      : await db.getAllAsync<FoodRow>('SELECT * FROM foods ORDER BY name COLLATE NOCASE LIMIT 200', []);
    return rows.map(foodFromRow);
  },

  async recentFoods(db: Db, limit = 15): Promise<Food[]> {
    return (
      await db.getAllAsync<FoodRow>('SELECT * FROM foods WHERE last_used_at IS NOT NULL ORDER BY last_used_at DESC LIMIT ?', [limit])
    ).map(foodFromRow);
  },

  async favoriteFoods(db: Db): Promise<Food[]> {
    return (await db.getAllAsync<FoodRow>('SELECT * FROM foods WHERE is_favorite = 1 ORDER BY name COLLATE NOCASE', [])).map(foodFromRow);
  },

  // ----- diary -----
  /** Adds an entry with totals = per-serving nutrients × servings (snapshotted). */
  async addEntry(
    db: Db,
    e: { day: string; meal: Meal; foodId: string | null; name: string; servings: number; perServing: Nutrients },
  ): Promise<void> {
    if (!(e.servings > 0 && e.servings <= 100)) throw new AppError('errors.servings');
    const err = validateNutrients(e.perServing);
    if (err) throw err;
    if (!e.name.trim()) throw new AppError('errors.enterName');
    await db.withTransactionAsync(async () => {
      await db.runAsync(
        `INSERT INTO food_entries (id, eaten_on, meal, food_id, name, servings, calories, protein_g, carbs_g, fat_g, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          newId(),
          e.day,
          e.meal,
          e.foodId,
          e.name.trim().slice(0, 80),
          e.servings,
          r1(e.perServing.calories * e.servings),
          r1(e.perServing.proteinG * e.servings),
          r1(e.perServing.carbsG * e.servings),
          r1(e.perServing.fatG * e.servings),
          nowIso(),
        ],
      );
      if (e.foodId) await db.runAsync('UPDATE foods SET last_used_at = ? WHERE id = ?', [nowIso(), e.foodId]);
    });
  },

  /** Scales an entry's snapshot totals to a new number of servings. */
  async updateEntryServings(db: Db, id: string, servings: number): Promise<void> {
    if (!(servings > 0 && servings <= 100)) throw new AppError('errors.servings');
    const e = await db.getFirstAsync<EntryRow>('SELECT * FROM food_entries WHERE id = ?', [id]);
    if (!e) return;
    const k = servings / e.servings;
    await db.runAsync('UPDATE food_entries SET servings = ?, calories = ?, protein_g = ?, carbs_g = ?, fat_g = ? WHERE id = ?', [
      servings,
      r1(e.calories * k),
      r1(e.protein_g * k),
      r1(e.carbs_g * k),
      r1(e.fat_g * k),
      id,
    ]);
  },

  async moveEntry(db: Db, id: string, meal: Meal): Promise<void> {
    await db.runAsync('UPDATE food_entries SET meal = ? WHERE id = ?', [meal, id]);
  },

  async deleteEntry(db: Db, id: string): Promise<void> {
    await db.runAsync('DELETE FROM food_entries WHERE id = ?', [id]);
  },

  /** Copies every diary entry of one day (optionally one meal) to another day. Returns how many were copied. */
  async copyDay(db: Db, fromDay: string, toDay: string, meal?: Meal): Promise<number> {
    const rows = (await this.entriesForDay(db, fromDay)).filter((e) => !meal || e.meal === meal);
    if (!rows.length) return 0;
    await db.withTransactionAsync(async () => {
      for (const e of rows) {
        await db.runAsync(
          `INSERT INTO food_entries (id, eaten_on, meal, food_id, name, servings, calories, protein_g, carbs_g, fat_g, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [newId(), toDay, e.meal, e.foodId, e.name, e.servings, e.calories, e.proteinG, e.carbsG, e.fatG, nowIso()],
        );
      }
    });
    return rows.length;
  },

  async entriesForDay(db: Db, day: string): Promise<FoodEntry[]> {
    return (await db.getAllAsync<EntryRow>('SELECT * FROM food_entries WHERE eaten_on = ? ORDER BY created_at', [day])).map(entryFromRow);
  },

  /** Per-day totals for days with entries, between two YYYY-MM-DD dates inclusive. */
  async dailyTotals(db: Db, fromDay: string, toDay: string): Promise<DayTotals[]> {
    return db.getAllAsync<DayTotals>(
      `SELECT eaten_on AS day, SUM(calories) AS calories, SUM(protein_g) AS proteinG, SUM(carbs_g) AS carbsG,
         SUM(fat_g) AS fatG, COUNT(*) AS entries
       FROM food_entries WHERE eaten_on BETWEEN ? AND ? GROUP BY eaten_on ORDER BY eaten_on`,
      [fromDay, toDay],
    );
  },
};
