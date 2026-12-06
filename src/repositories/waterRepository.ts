import type { Db } from '../db/types';
import { AppError } from '../i18n';
import { nowIso } from '../lib/dates';
import { newId } from '../lib/id';
import { settingsRepository } from './settingsRepository';

const TARGET_KEY = 'water_target_ml';
export const DEFAULT_WATER_TARGET_ML = 2500;

/**
 * Usual daily water guidance: about 35 ml per kg of body weight, rounded to 250 ml and kept
 * between 1.5 and 4 l. Without a weight: 2 l for women, 2.5 l otherwise (EFSA adequate intake
 * from drinks is roughly 1.6 l / 2.0 l; active people need more).
 */
export function recommendedWaterMl(weightKg: number | null, sex: string | null): number {
  if (weightKg && weightKg > 0) return Math.min(4000, Math.max(1500, Math.round((weightKg * 35) / 250) * 250));
  return sex === 'female' ? 2000 : DEFAULT_WATER_TARGET_ML;
}

export const waterRepository = {
  async add(db: Db, day: string, ml: number): Promise<void> {
    if (!(Number.isInteger(ml) && ml > 0 && ml <= 5000)) throw new AppError('errors.waterAmount');
    await db.runAsync('INSERT INTO water_entries (id, day, ml, created_at) VALUES (?, ?, ?, ?)', [newId(), day, ml, nowIso()]);
  },

  /** Removes the most recent entry of the day (undo). */
  async undoLast(db: Db, day: string): Promise<void> {
    await db.runAsync(
      'DELETE FROM water_entries WHERE id = (SELECT id FROM water_entries WHERE day = ? ORDER BY created_at DESC, rowid DESC LIMIT 1)',
      [day],
    );
  },

  async totalForDay(db: Db, day: string): Promise<number> {
    return (await db.getFirstAsync<{ ml: number | null }>('SELECT SUM(ml) AS ml FROM water_entries WHERE day = ?', [day]))?.ml ?? 0;
  },

  async dailyTotals(db: Db, fromDay: string, toDay: string): Promise<{ day: string; ml: number }[]> {
    return db.getAllAsync('SELECT day, SUM(ml) AS ml FROM water_entries WHERE day BETWEEN ? AND ? GROUP BY day ORDER BY day', [fromDay, toDay]);
  },

  /** The target you set; until then the usual recommendation for your body weight. */
  async target(db: Db): Promise<number> {
    const saved = await settingsRepository.get<number | null>(db, TARGET_KEY, null);
    return saved ?? (await this.recommended(db));
  },

  /** True once the person chose their own target (it no longer follows body weight). */
  async hasCustomTarget(db: Db): Promise<boolean> {
    return (await settingsRepository.get<number | null>(db, TARGET_KEY, null)) !== null;
  },

  async recommended(db: Db): Promise<number> {
    const w = await db.getFirstAsync<{ weight_kg: number }>('SELECT weight_kg FROM body_weight_entries ORDER BY measured_on DESC LIMIT 1', []);
    const p = await db.getFirstAsync<{ sex: string | null }>('SELECT sex FROM profile LIMIT 1', []);
    return recommendedWaterMl(w?.weight_kg ?? null, p?.sex ?? null);
  },

  /** Back to the recommendation (follows body weight again). */
  async clearTarget(db: Db): Promise<void> {
    await settingsRepository.remove(db, TARGET_KEY);
  },

  async setTarget(db: Db, ml: number): Promise<void> {
    if (!(Number.isInteger(ml) && ml >= 500 && ml <= 6000)) throw new AppError('errors.waterTarget');
    await settingsRepository.set(db, TARGET_KEY, ml);
  },
};
