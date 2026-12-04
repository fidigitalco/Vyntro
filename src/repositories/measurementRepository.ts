import { AppError } from '../i18n';
import type { Db } from '../db/types';
import { MEASUREMENT_SITES, type BodyMeasurement, type MeasurementSite } from '../domain/models';
import { newId } from '../lib/id';

interface Row {
  id: string;
  measured_on: string;
  site: MeasurementSite;
  value_cm: number;
}
const fromRow = (r: Row): BodyMeasurement => ({ id: r.id, measuredOn: r.measured_on, site: r.site, valueCm: r.value_cm });

export const MIN_MEASUREMENT_CM = 5;
export const MAX_MEASUREMENT_CM = 250;
export const MIN_BODY_FAT_PCT = 2;
export const MAX_BODY_FAT_PCT = 70;

/** Valid canonical range for a site (cm, or % for body fat). */
export const measurementRange = (site: MeasurementSite): [number, number] =>
  site === 'body_fat' ? [MIN_BODY_FAT_PCT, MAX_BODY_FAT_PCT] : [MIN_MEASUREMENT_CM, MAX_MEASUREMENT_CM];

export const measurementRepository = {
  /** Save several sites for one day; one value per site per day (re-logging replaces it). */
  async saveDay(db: Db, day: string, values: Partial<Record<MeasurementSite, number>>): Promise<void> {
    for (const [site, v] of Object.entries(values)) {
      if (!MEASUREMENT_SITES.includes(site as MeasurementSite)) throw new AppError('errors.unknownSite');
      const [lo, hi] = measurementRange(site as MeasurementSite);
      if (!(v! >= lo && v! <= hi)) throw new AppError('errors.measurementRange');
    }
    await db.withTransactionAsync(async () => {
      for (const [site, v] of Object.entries(values)) {
        await db.runAsync(
          `INSERT INTO body_measurements (id, measured_on, site, value_cm) VALUES (?, ?, ?, ?)
           ON CONFLICT(measured_on, site) DO UPDATE SET value_cm = excluded.value_cm`,
          [newId(), day, site, Math.round(v! * 10) / 10],
        );
      }
    });
  },

  async list(db: Db): Promise<BodyMeasurement[]> {
    return (await db.getAllAsync<Row>('SELECT * FROM body_measurements ORDER BY measured_on DESC, site', [])).map(fromRow);
  },

  /** Distinct measurement days, newest first, with that day's values. */
  async byDay(db: Db): Promise<{ day: string; values: Partial<Record<MeasurementSite, number>> }[]> {
    const all = await this.list(db);
    const map = new Map<string, Partial<Record<MeasurementSite, number>>>();
    for (const m of all) {
      const v = map.get(m.measuredOn) ?? {};
      v[m.site] = m.valueCm;
      map.set(m.measuredOn, v);
    }
    return [...map.entries()].map(([day, values]) => ({ day, values }));
  },

  async removeDay(db: Db, day: string): Promise<void> {
    await db.runAsync('DELETE FROM body_measurements WHERE measured_on = ?', [day]);
  },
};
