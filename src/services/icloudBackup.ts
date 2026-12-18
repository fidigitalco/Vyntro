import { Platform } from 'react-native';
import ICloud from '../../modules/vyntro-icloud';
import type { Db } from '../db/types';
import { AppError } from '../i18n';
import { localDay } from '../lib/dates';
import { settingsRepository } from '../repositories/settingsRepository';
import { backupToCsv, buildBackup } from './backupCore';

export type BackupFrequency = 'off' | 'daily' | 'weekly' | 'monthly';

export interface ICloudBackupSettings {
  frequency: BackupFrequency;
  /** ISO time of the last successful backup. */
  lastAt: string | null;
}

const KEY = 'icloud_backup';
const PREFIX = 'vyntro-backup-';
/** Older backups beyond this many are deleted from iCloud Drive. */
export const ICLOUD_KEEP = 10;
const DAY = 24 * 60 * 60 * 1000;
const INTERVAL: Record<Exclude<BackupFrequency, 'off'>, number> = { daily: DAY, weekly: 7 * DAY, monthly: 30 * DAY };
const DEFAULTS: ICloudBackupSettings = { frequency: 'off', lastAt: null };

/** True when a backup is due under these settings. A small margin lets "daily" run on each day's first open. */
export function isDue(s: ICloudBackupSettings, now = Date.now()): boolean {
  if (s.frequency === 'off') return false;
  if (!s.lastAt) return true;
  const last = Date.parse(s.lastAt);
  if (Number.isNaN(last)) return true;
  return now - last >= INTERVAL[s.frequency] - 2 * 60 * 60 * 1000;
}

let running: Promise<string> | null = null;

export const icloudBackup = {
  /** iPhone builds that include the native module. */
  supported: Platform.OS === 'ios' && ICloud !== null,

  /** Signed in to iCloud with iCloud Drive on. */
  available(): boolean {
    try {
      return ICloud?.isAvailable() ?? false;
    } catch {
      return false;
    }
  },

  async getSettings(db: Db): Promise<ICloudBackupSettings> {
    return { ...DEFAULTS, ...(await settingsRepository.get<Partial<ICloudBackupSettings>>(db, KEY, {})) };
  },

  async setFrequency(db: Db, frequency: BackupFrequency): Promise<ICloudBackupSettings> {
    const next = { ...(await this.getSettings(db)), frequency };
    await settingsRepository.set(db, KEY, next);
    return next;
  },

  /** Writes today's backup to Files → iCloud Drive → FitFour. One file per day; the newest 10 are kept. */
  backupNow(db: Db): Promise<string> {
    running ??= (async () => {
      if (!ICloud) throw new AppError('errors.icloudUnavailable');
      if (!ICloud.isAvailable()) throw new AppError('errors.icloudUnavailable');
      const backup = await buildBackup(db);
      let name: string;
      try {
        name = await ICloud.writeBackupAsync(`${PREFIX}${localDay()}.csv`, backupToCsv(backup), PREFIX, ICLOUD_KEEP);
      } catch {
        throw new AppError('errors.icloudBackupFailed');
      }
      const s = await this.getSettings(db);
      await settingsRepository.set(db, KEY, { ...s, lastAt: new Date().toISOString() });
      return name;
    })().finally(() => {
      running = null;
    });
    return running;
  },

  /** Runs on app start and when the app returns to the foreground. Silent; never throws. */
  async maybeAutoBackup(db: Db): Promise<void> {
    if (!this.supported) return;
    try {
      const s = await this.getSettings(db);
      if (!isDue(s) || !this.available()) return;
      const hasProfile = await db.getFirstAsync<{ one: number }>('SELECT 1 AS one FROM profile LIMIT 1', []);
      if (!hasProfile) return;
      await this.backupNow(db);
    } catch {
      // Tried again next time the app opens.
    }
  },
};
