import { AppError } from '../i18n';
import type { Db } from '../db/types';
import type { BodyWeightEntry } from '../domain/models';
import { nowIso } from '../lib/dates';
import { newId } from '../lib/id';

interface Row {
  id: string;
  measured_on: string;
  weight_kg: number;
}

const fromRow = (r: Row): BodyWeightEntry => ({ id: r.id, measuredOn: r.measured_on, weightKg: r.weight_kg });

export const MIN_BODY_WEIGHT_KG = 25;
export const MAX_BODY_WEIGHT_KG = 350;

export const bodyWeightRepository = {
  /** One entry per day: logging again on the same day replaces that day's value. */
  async upsert(db: Db, measuredOn: string, weightKg: number): Promise<void> {
    if (!(weightKg >= MIN_BODY_WEIGHT_KG && weightKg <= MAX_BODY_WEIGHT_KG)) {
      throw new AppError('errors.bodyWeightRange');
    }
    await db.runAsync(
      `INSERT INTO body_weight_entries (id, measured_on, weight_kg, created_at) VALUES (?, ?, ?, ?)
       ON CONFLICT(measured_on) DO UPDATE SET weight_kg = excluded.weight_kg`,
      [newId(), measuredOn, weightKg, nowIso()],
    );
  },

  async latest(db: Db): Promise<BodyWeightEntry | null> {
    const r = await db.getFirstAsync<Row>('SELECT * FROM body_weight_entries ORDER BY measured_on DESC LIMIT 1', []);
    return r ? fromRow(r) : null;
  },

  async list(db: Db, sinceDay?: string): Promise<BodyWeightEntry[]> {
    const rows = sinceDay
      ? await db.getAllAsync<Row>('SELECT * FROM body_weight_entries WHERE measured_on >= ? ORDER BY measured_on', [sinceDay])
      : await db.getAllAsync<Row>('SELECT * FROM body_weight_entries ORDER BY measured_on', []);
    return rows.map(fromRow);
  },

  async remove(db: Db, id: string): Promise<void> {
    await db.runAsync('DELETE FROM body_weight_entries WHERE id = ?', [id]);
  },
};
