import type { Db } from '../db/types';
import { AppError } from '../i18n';
import { nowIso } from '../lib/dates';
import { newId } from '../lib/id';
import { settingsRepository } from './settingsRepository';

const TARGET_KEY = 'water_target_ml';
export const DEFAULT_WATER_TARGET_ML = 2500;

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

  async target(db: Db): Promise<number> {
    return settingsRepository.get(db, TARGET_KEY, DEFAULT_WATER_TARGET_ML);
  },

  async setTarget(db: Db, ml: number): Promise<void> {
    if (!(Number.isInteger(ml) && ml >= 500 && ml <= 6000)) throw new AppError('errors.waterTarget');
    await settingsRepository.set(db, TARGET_KEY, ml);
  },
};
