import type { Db } from '../db/types';

/** Small JSON key/value store for app settings that don't deserve a table. */
export const settingsRepository = {
  async get<T>(db: Db, key: string, fallback: T): Promise<T> {
    const r = await db.getFirstAsync<{ value: string }>('SELECT value FROM settings WHERE key = ?', [key]);
    if (!r) return fallback;
    try {
      return JSON.parse(r.value) as T;
    } catch {
      return fallback;
    }
  },

  async set<T>(db: Db, key: string, value: T): Promise<void> {
    await db.runAsync(
      'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
      [key, JSON.stringify(value)],
    );
  },

  async remove(db: Db, key: string): Promise<void> {
    await db.runAsync('DELETE FROM settings WHERE key = ?', [key]);
  },
};

export const SETTINGS_KEYS = {
  activePlanId: 'active_plan_id',
  reminders: 'reminders',
  volumeGuidance: 'volume_guidance',
  secondaryFactor: 'volume_secondary_factor',
  devProOverride: 'dev_pro_override',
} as const;
