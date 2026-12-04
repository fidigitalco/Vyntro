import type { Db } from '../db/types';
import { remaining, usageMonth } from '../domain/pro';
import { settingsRepository } from './settingsRepository';

/**
 * Monthly counters for metered AI features. This on-device count drives the
 * UI ("3 of 5 left"); the server must enforce the same quota, because a local
 * counter can be reset by reinstalling. See docs/BACKEND.md.
 */
export type MeteredFeature = 'aiCoach' | 'foodScan';

const key = (feature: MeteredFeature, month: string) => `usage:${feature}:${month}`;

export const usageRepository = {
  async used(db: Db, feature: MeteredFeature, month = usageMonth()): Promise<number> {
    return settingsRepository.get(db, key(feature, month), 0);
  },

  async left(db: Db, feature: MeteredFeature, limit: number, month = usageMonth()): Promise<number> {
    return remaining(await this.used(db, feature, month), limit);
  },

  /** Counts one successful use. Call only after the request succeeded. */
  async record(db: Db, feature: MeteredFeature, month = usageMonth()): Promise<number> {
    const n = (await this.used(db, feature, month)) + 1;
    await settingsRepository.set(db, key(feature, month), n);
    return n;
  },
};
