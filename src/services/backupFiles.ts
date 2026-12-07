import { AppError } from '../i18n';
import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import type { Db } from '../db/types';
import { localDay } from '../lib/dates';
import { backupToCsv, buildBackup, parseBackup, type BackupFile } from './backupCore';

/** Writes a file to the cache folder and opens the system share sheet (Files, AirDrop, email…). */
async function shareText(name: string, content: string, mimeType: string, uti: string) {
  const file = new File(Paths.cache, name);
  if (file.exists) file.delete();
  file.create();
  await file.write(content);
  if (!(await Sharing.isAvailableAsync())) throw new AppError('errors.sharingUnavailable');
  await Sharing.shareAsync(file.uri, { mimeType, UTI: uti, dialogTitle: name });
}

/** The full backup as one CSV file (opens in Excel or Numbers, and can be imported again). */
export async function exportBackup(db: Db): Promise<void> {
  const backup = await buildBackup(db);
  await shareText(`vyntro-backup-${localDay()}.csv`, backupToCsv(backup), 'text/csv', 'public.comma-separated-values-text');
}

export async function exportCsv(name: string, csv: string): Promise<void> {
  await shareText(`vyntro-${name}-${localDay()}.csv`, csv, 'text/csv', 'public.comma-separated-values-text');
}

/** Lets the user pick a backup file (CSV, or an older JSON one); returns the parsed backup or null if cancelled. */
export async function pickBackup(): Promise<BackupFile | null> {
  const res = await DocumentPicker.getDocumentAsync({
    type: ['text/csv', 'text/comma-separated-values', 'application/json', 'text/plain', '*/*'],
    copyToCacheDirectory: true,
  });
  if (res.canceled || !res.assets?.[0]) return null;
  const text = await new File(res.assets[0].uri).text();
  return parseBackup(text);
}
