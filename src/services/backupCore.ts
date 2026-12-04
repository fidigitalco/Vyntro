import { AppError } from '../i18n';
import { SCHEMA_VERSION, syncExerciseLibrary } from '../db/migrations';
import type { Db, SqlParam } from '../db/types';

/**
 * Local backup format. Plain JSON of every table, so users own their data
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

export function parseBackup(text: string): BackupFile {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new AppError('errors.backupNotJson');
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
