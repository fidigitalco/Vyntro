import type { Db } from '../db/types';
import { localDay } from '../lib/dates';
import { settingsRepository } from '../repositories/settingsRepository';
import { backupToCsv, buildBackup, parseBackup, type BackupFile } from './backupCore';
import { googleDrive } from './googleDrive';
import { ICLOUD_KEEP, isDue, type BackupFrequency, type ICloudBackupSettings } from './icloudBackup';

export type GoogleBackupSettings = ICloudBackupSettings;

const KEY = 'gdrive_backup';
const PREFIX = 'vyntro-backup-';
const DEFAULTS: GoogleBackupSettings = { frequency: 'off', lastAt: null };

let running: Promise<void> | null = null;

/** Automatic backups to the user's own Google Drive (folder "FitFour"), same schedule options as iCloud. */
export const googleBackup = {
  supported: googleDrive.configured,

  async getSettings(db: Db): Promise<GoogleBackupSettings> {
    return { ...DEFAULTS, ...(await settingsRepository.get<Partial<GoogleBackupSettings>>(db, KEY, {})) };
  },

  async setFrequency(db: Db, frequency: BackupFrequency): Promise<GoogleBackupSettings> {
    const next = { ...(await this.getSettings(db)), frequency };
    await settingsRepository.set(db, KEY, next);
    return next;
  },

  connect: () => googleDrive.connect(),
  connectedEmail: () => googleDrive.connectedEmail(),

  /** Turning the connection off also stops automatic backups. */
  async disconnect(db: Db): Promise<void> {
    await googleDrive.disconnect();
    await settingsRepository.set(db, KEY, DEFAULTS);
  },

  /** Uploads today's backup (one file per day; the newest 10 are kept). */
  backupNow(db: Db): Promise<void> {
    running ??= (async () => {
      const backup = await buildBackup(db);
      await googleDrive.upload(`${PREFIX}${localDay()}.csv`, backupToCsv(backup), PREFIX, ICLOUD_KEEP);
      const s = await this.getSettings(db);
      await settingsRepository.set(db, KEY, { ...s, lastAt: new Date().toISOString() });
    })().finally(() => {
      running = null;
    });
    return running;
  },

  /** The newest backup in Google Drive, parsed and checked; null when there is none. */
  async latest(): Promise<BackupFile | null> {
    const text = await googleDrive.downloadLatest(PREFIX);
    return text ? parseBackup(text) : null;
  },

  /** Runs on app start and when the app returns to the foreground. Silent; never throws. */
  async maybeAutoBackup(db: Db): Promise<void> {
    if (!this.supported) return;
    try {
      const s = await this.getSettings(db);
      if (!isDue(s) || !(await googleDrive.isConnected())) return;
      const hasProfile = await db.getFirstAsync<{ one: number }>('SELECT 1 AS one FROM profile LIMIT 1', []);
      if (!hasProfile) return;
      await this.backupNow(db);
    } catch {
      // Tried again next time the app opens.
    }
  },
};
