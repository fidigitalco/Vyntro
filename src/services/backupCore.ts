import { AppError } from '../i18n';
import { SCHEMA_VERSION, syncExerciseLibrary } from '../db/migrations';
import type { Db, SqlParam } from '../db/types';

/**
 * Local backup format: every table, exported as one CSV file (older backups were JSON), so users own their data
 * and can move it between devices. Progress photos are deliberately NOT
 * included (they stay private on the device and would bloat the file).
 */

/** Insert order respects foreign keys; deletes run in reverse. */
export const BACKUP_TABLES = [
  'profile',
  'settings',
  'exercises',
  'plans',
  'plan_days',
  'plan_exercises',
  'day_programs',
  'day_program_exercises',
  'workouts',
  'workout_exercises',
  'workout_sets',
  'body_weight_entries',
  'body_measurements',
  'foods',
  'food_entries',
  'water_entries',
] as const;

export interface BackupFile {
  app: 'Vyntro';
  format: 1;
  schemaVersion: number;
  exportedAt: string;
  tables: Record<string, Record<string, SqlParam>[]>;
}

export async function buildBackup(db: Db): Promise<BackupFile> {
  const tables: BackupFile['tables'] = {};
  for (const t of BACKUP_TABLES) {
    tables[t] = await db.getAllAsync<Record<string, SqlParam>>(`SELECT * FROM ${t}`, []);
  }
  return { app: 'Vyntro', format: 1, schemaVersion: SCHEMA_VERSION, exportedAt: new Date().toISOString(), tables };
}

// ---------- Backup as CSV ----------
// One file that opens in Excel or Numbers: a "#table" line names each table, then its
// header row and rows. An empty cell is "no value" (null); "" is an empty text.

const CSV_MAGIC = '#Vyntro backup';

const backupCell = (v: SqlParam | undefined): string => {
  if (v === null || v === undefined) return '';
  const s = String(v);
  return s === '' || /[",\n\r]/.test(s) || /^\s|\s$/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function backupToCsv(b: BackupFile): string {
  const lines = [`${CSV_MAGIC},format=${b.format},schema=${b.schemaVersion},exported=${b.exportedAt}`];
  for (const t of BACKUP_TABLES) {
    const rows = b.tables[t] ?? [];
    const cols = [...new Set(rows.flatMap((r) => Object.keys(r)))];
    lines.push('', `#table,${t}`);
    if (!rows.length) continue;
    lines.push(cols.join(','));
    for (const r of rows) lines.push(cols.map((c) => backupCell(r[c])).join(','));
  }
  return lines.join('\n') + '\n';
}

/** Splits CSV text into rows of cells; `quoted` tells "" (empty text) from an empty cell (null). */
function readCsv(text: string): { value: string; quoted: boolean }[][] {
  const rows: { value: string; quoted: boolean }[][] = [];
  let row: { value: string; quoted: boolean }[] = [];
  let cell = '';
  let quoted = false;
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') inQuotes = false;
      else cell += ch;
      continue;
    }
    if (ch === '"') {
      inQuotes = true;
      quoted = true;
    } else if (ch === ',') {
      row.push({ value: cell, quoted });
      cell = '';
      quoted = false;
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push({ value: cell, quoted });
      rows.push(row);
      row = [];
      cell = '';
      quoted = false;
    } else cell += ch;
  }
  if (cell !== '' || quoted || row.length) {
    row.push({ value: cell, quoted });
    rows.push(row);
  }
  return rows;
}

function csvToBackup(text: string): BackupFile {
  const rows = readCsv(text.replace(/^\uFEFF/, ''));
  const head = rows[0]?.map((c) => c.value) ?? [];
  if (head[0] !== CSV_MAGIC) throw new AppError('errors.backupNotVyntro');
  const meta = Object.fromEntries(head.slice(1).map((kv) => kv.split('=') as [string, string]));
  const tables: BackupFile['tables'] = {};
  let table: string | null = null;
  let cols: string[] | null = null;
  for (const r of rows.slice(1)) {
    if (r.length === 1 && r[0].value === '' && !r[0].quoted) continue;
    if (r[0]?.value === '#table') {
      table = r[1]?.value ?? null;
      cols = null;
      if (table) tables[table] = [];
      continue;
    }
    if (!table) continue;
    if (!cols) {
      cols = r.map((c) => c.value);
      continue;
    }
    const rec: Record<string, SqlParam> = {};
    cols.forEach((c, i) => {
      const cell = r[i];
      rec[c] = !cell || (cell.value === '' && !cell.quoted) ? null : cell.value;
    });
    tables[table].push(rec);
  }
  return { app: 'Vyntro', format: Number(meta.format) as 1, schemaVersion: Number(meta.schema), exportedAt: meta.exported ?? '', tables };
}

/** Reads a backup file: the CSV this app writes, or an older JSON backup. */
export function parseBackup(text: string): BackupFile {
  let data: unknown;
  if (!text.trimStart().startsWith('{')) {
    data = csvToBackup(text);
  } else {
    try {
      data = JSON.parse(text);
    } catch {
      throw new AppError('errors.backupNotJson');
    }
  }
  const b = data as Partial<BackupFile>;
  if (b?.app !== 'Vyntro' || b.format !== 1 || typeof b.tables !== 'object' || b.tables === null) {
    throw new AppError('errors.backupNotVyntro');
  }
  if (typeof b.schemaVersion !== 'number' || b.schemaVersion > SCHEMA_VERSION) {
    throw new AppError('errors.backupNewer');
  }
  return b as BackupFile;
}

export function backupSummary(b: BackupFile) {
  const n = (t: string) => b.tables[t]?.length ?? 0;
  return {
    exportedAt: b.exportedAt,
    workouts: n('workouts'),
    plans: n('plans'),
    weighIns: n('body_weight_entries'),
    foodEntries: n('food_entries'),
  };
}

/**
 * Replaces all data with the backup, atomically. Only columns that exist in
 * the current schema are inserted (older backups get defaults for new columns).
 */
export async function restoreBackup(db: Db, b: BackupFile): Promise<void> {
  const columns: Record<string, Set<string>> = {};
  for (const t of BACKUP_TABLES) {
    const info = await db.getAllAsync<{ name: string }>(`PRAGMA table_info(${t})`, []);
    columns[t] = new Set(info.map((c) => c.name));
  }
  await db.withTransactionAsync(async () => {
    for (const t of [...BACKUP_TABLES].reverse()) await db.runAsync(`DELETE FROM ${t}`, []);
    for (const t of BACKUP_TABLES) {
      for (const row of b.tables[t] ?? []) {
        const keys = Object.keys(row).filter((k) => columns[t].has(k));
        if (!keys.length) continue;
        await db.runAsync(
          `INSERT INTO ${t} (${keys.join(', ')}) VALUES (${keys.map(() => '?').join(', ')})`,
          keys.map((k) => row[k] ?? null),
        );
      }
    }
  });
  await syncExerciseLibrary(db);
}

/** Wipes all user data (the exercise library is re-seeded). */
export async function deleteAllData(db: Db): Promise<void> {
  await db.withTransactionAsync(async () => {
    for (const t of [...BACKUP_TABLES].reverse()) await db.runAsync(`DELETE FROM ${t}`, []);
    await db.runAsync('DELETE FROM progress_photos', []);
  });
  await syncExerciseLibrary(db);
}

// ---------- CSV ----------
const csvCell = (v: unknown) => {
  const s = v === null || v === undefined ? '' : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
export const toCsv = (header: string[], rows: unknown[][]) => [header, ...rows].map((r) => r.map(csvCell).join(',')).join('\n');

export async function workoutsCsv(db: Db): Promise<string> {
  const rows = await db.getAllAsync<Record<string, SqlParam>>(
    `SELECT w.started_at, w.name AS workout, e.name AS exercise, s.set_index + 1 AS set_number,
       s.weight_kg, s.reps, s.rpe, s.is_warmup
     FROM workout_sets s JOIN workout_exercises we ON we.id = s.workout_exercise_id
     JOIN workouts w ON w.id = we.workout_id JOIN exercises e ON e.id = we.exercise_id
     WHERE w.status = 'completed' AND s.completed = 1 ORDER BY w.started_at, we.sort_order, s.set_index`,
    [],
  );
  const h = ['started_at', 'workout', 'exercise', 'set_number', 'weight_kg', 'reps', 'rpe', 'is_warmup'];
  return toCsv(h, rows.map((r) => h.map((k) => r[k])));
}

export async function bodyWeightCsv(db: Db): Promise<string> {
  const rows = await db.getAllAsync<{ measured_on: string; weight_kg: number }>('SELECT measured_on, weight_kg FROM body_weight_entries ORDER BY measured_on', []);
  return toCsv(['date', 'weight_kg'], rows.map((r) => [r.measured_on, r.weight_kg]));
}

export async function nutritionCsv(db: Db): Promise<string> {
  const rows = await db.getAllAsync<Record<string, SqlParam>>(
    'SELECT eaten_on, meal, name, servings, calories, protein_g, carbs_g, fat_g FROM food_entries ORDER BY eaten_on, created_at',
    [],
  );
  const h = ['eaten_on', 'meal', 'name', 'servings', 'calories', 'protein_g', 'carbs_g', 'fat_g'];
  return toCsv(h, rows.map((r) => h.map((k) => r[k])));
}
