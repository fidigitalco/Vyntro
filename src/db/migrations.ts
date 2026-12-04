import { AppError } from '../i18n';
import { EXERCISE_SEED } from '../data/exercises';
import type { Db } from './types';

/**
 * Ordered schema migrations. NEVER edit a shipped migration — append a new
 * one. The current version is tracked in PRAGMA user_version.
 *
 * Conventions:
 *  - TEXT UUID primary keys (sync-ready).
 *  - Canonical metric units: *_kg, *_cm, *_g, calories in kcal.
 *  - Timestamps are ISO-8601 strings; calendar days are YYYY-MM-DD.
 *  - Booleans are INTEGER 0/1.
 */
export const MIGRATIONS: string[] = [
  // v1 — initial schema
  `
  CREATE TABLE profile (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    goal TEXT NOT NULL,
    experience TEXT NOT NULL,
    days_per_week INTEGER NOT NULL CHECK (days_per_week BETWEEN 1 AND 7),
    equipment TEXT NOT NULL,
    unit_system TEXT NOT NULL DEFAULT 'metric',
    birth_year INTEGER,
    height_cm REAL,
    sex TEXT,
    target_weight_kg REAL,
    focus_areas TEXT NOT NULL DEFAULT '[]',
    calorie_target INTEGER,
    protein_target_g INTEGER,
    carbs_target_g INTEGER,
    fat_target_g INTEGER,
    progression_enabled INTEGER NOT NULL DEFAULT 1,
    onboarding_completed_at TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE TABLE exercises (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    primary_muscle TEXT NOT NULL,
    secondary_muscles TEXT NOT NULL DEFAULT '[]',
    equipment TEXT NOT NULL,
    load_type TEXT NOT NULL DEFAULT 'weighted',
    mechanic TEXT NOT NULL,
    instructions TEXT NOT NULL DEFAULT '',
    safety_notes TEXT NOT NULL DEFAULT '',
    image_ref TEXT,
    is_custom INTEGER NOT NULL DEFAULT 0,
    weight_increment_kg REAL NOT NULL DEFAULT 2.5
  );
  CREATE INDEX idx_exercises_primary ON exercises(primary_muscle);

  CREATE TABLE plans (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    is_template INTEGER NOT NULL DEFAULT 0,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE plan_days (
    id TEXT PRIMARY KEY,
    plan_id TEXT NOT NULL REFERENCES plans(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    weekday INTEGER CHECK (weekday IS NULL OR weekday BETWEEN 0 AND 6),
    sort_order INTEGER NOT NULL DEFAULT 0
  );
  CREATE INDEX idx_plan_days_plan ON plan_days(plan_id);

  CREATE TABLE plan_exercises (
    id TEXT PRIMARY KEY,
    plan_day_id TEXT NOT NULL REFERENCES plan_days(id) ON DELETE CASCADE,
    exercise_id TEXT NOT NULL REFERENCES exercises(id),
    sort_order INTEGER NOT NULL DEFAULT 0,
    target_sets INTEGER NOT NULL,
    rep_min INTEGER NOT NULL,
    rep_max INTEGER NOT NULL,
    rest_seconds INTEGER NOT NULL DEFAULT 90,
    CHECK (rep_min <= rep_max)
  );
  CREATE INDEX idx_plan_exercises_day ON plan_exercises(plan_day_id);

  CREATE TABLE workouts (
    id TEXT PRIMARY KEY,
    plan_day_id TEXT REFERENCES plan_days(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    started_at TEXT NOT NULL,
    ended_at TEXT,
    status TEXT NOT NULL DEFAULT 'active',
    notes TEXT NOT NULL DEFAULT ''
  );
  CREATE INDEX idx_workouts_started ON workouts(started_at);
  CREATE INDEX idx_workouts_status ON workouts(status);

  CREATE TABLE workout_exercises (
    id TEXT PRIMARY KEY,
    workout_id TEXT NOT NULL REFERENCES workouts(id) ON DELETE CASCADE,
    exercise_id TEXT NOT NULL REFERENCES exercises(id),
    sort_order INTEGER NOT NULL DEFAULT 0,
    target_sets INTEGER NOT NULL DEFAULT 3,
    rep_min INTEGER NOT NULL DEFAULT 8,
    rep_max INTEGER NOT NULL DEFAULT 12,
    rest_seconds INTEGER NOT NULL DEFAULT 90
  );
  CREATE INDEX idx_workout_exercises_workout ON workout_exercises(workout_id);
  CREATE INDEX idx_workout_exercises_exercise ON workout_exercises(exercise_id);

  CREATE TABLE workout_sets (
    id TEXT PRIMARY KEY,
    workout_exercise_id TEXT NOT NULL REFERENCES workout_exercises(id) ON DELETE CASCADE,
    set_index INTEGER NOT NULL,
    weight_kg REAL NOT NULL DEFAULT 0,
    reps INTEGER NOT NULL DEFAULT 0,
    rpe REAL CHECK (rpe IS NULL OR rpe BETWEEN 1 AND 10),
    completed INTEGER NOT NULL DEFAULT 0,
    is_warmup INTEGER NOT NULL DEFAULT 0,
    completed_at TEXT
  );
  CREATE INDEX idx_workout_sets_we ON workout_sets(workout_exercise_id);

  CREATE TABLE body_weight_entries (
    id TEXT PRIMARY KEY,
    measured_on TEXT NOT NULL UNIQUE,
    weight_kg REAL NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE body_measurements (
    id TEXT PRIMARY KEY,
    measured_on TEXT NOT NULL,
    site TEXT NOT NULL,
    value_cm REAL NOT NULL,
    UNIQUE (measured_on, site)
  );

  CREATE TABLE progress_photos (
    id TEXT PRIMARY KEY,
    taken_on TEXT NOT NULL,
    file_uri TEXT NOT NULL,
    pose TEXT,
    note TEXT NOT NULL DEFAULT ''
  );

  CREATE TABLE foods (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    serving_size REAL NOT NULL,
    serving_unit TEXT NOT NULL,
    calories REAL NOT NULL,
    protein_g REAL NOT NULL,
    carbs_g REAL NOT NULL,
    fat_g REAL NOT NULL,
    is_favorite INTEGER NOT NULL DEFAULT 0,
    last_used_at TEXT
  );

  CREATE TABLE food_entries (
    id TEXT PRIMARY KEY,
    eaten_on TEXT NOT NULL,
    meal TEXT NOT NULL,
    food_id TEXT REFERENCES foods(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    servings REAL NOT NULL,
    calories REAL NOT NULL,
    protein_g REAL NOT NULL,
    carbs_g REAL NOT NULL,
    fat_g REAL NOT NULL,
    created_at TEXT NOT NULL
  );
  CREATE INDEX idx_food_entries_day ON food_entries(eaten_on);
  `,

  // v2 — soft-delete for custom exercises (history keeps referencing them)
  `
  ALTER TABLE exercises ADD COLUMN archived INTEGER NOT NULL DEFAULT 0;
  CREATE INDEX idx_workouts_plan_day ON workouts(plan_day_id);
  `,

  // v3 — water tracking
  `
  CREATE TABLE water_entries (
    id TEXT PRIMARY KEY,
    day TEXT NOT NULL,
    ml INTEGER NOT NULL CHECK (ml > 0 AND ml <= 5000),
    created_at TEXT NOT NULL
  );
  CREATE INDEX idx_water_day ON water_entries(day);
  `,

  // v4 — optional display name on the local profile
  `
  ALTER TABLE profile ADD COLUMN display_name TEXT;
  `,

  // v5 — per-date training programs (calendar). Overrides the plan's weekday day.
  `
  CREATE TABLE day_programs (
    id TEXT PRIMARY KEY,
    day TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    notes TEXT,
    is_rest INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
  CREATE TABLE day_program_exercises (
    id TEXT PRIMARY KEY,
    program_id TEXT NOT NULL REFERENCES day_programs(id) ON DELETE CASCADE,
    exercise_id TEXT NOT NULL REFERENCES exercises(id),
    sort_order INTEGER NOT NULL,
    target_sets INTEGER NOT NULL,
    rep_min INTEGER NOT NULL,
    rep_max INTEGER NOT NULL,
    rest_seconds INTEGER NOT NULL
  );
  CREATE INDEX idx_day_program_exercises ON day_program_exercises(program_id);
  `,

  // v6 — link calendar programs to the plan day they came from, and workouts to the program they ran
  `
  ALTER TABLE day_programs ADD COLUMN plan_day_id TEXT REFERENCES plan_days(id) ON DELETE SET NULL;
  ALTER TABLE workouts ADD COLUMN day_program_id TEXT REFERENCES day_programs(id) ON DELETE SET NULL;
  `,

  // v7 — limitations, session length and goal pace on the profile; barcodes on saved foods
  `
  ALTER TABLE profile ADD COLUMN limitations TEXT NOT NULL DEFAULT '[]';
  ALTER TABLE profile ADD COLUMN session_minutes INTEGER;
  ALTER TABLE profile ADD COLUMN goal_pace TEXT NOT NULL DEFAULT 'moderate';
  ALTER TABLE foods ADD COLUMN barcode TEXT;
  CREATE INDEX idx_foods_barcode ON foods(barcode);
  `,

  // v8 — protein, carbs and fat of a diary entry may be unknown (NULL) instead of a misleading 0.
  // SQLite can't drop NOT NULL in place, so the table is rebuilt.
  `
  CREATE TABLE food_entries_v8 (
    id TEXT PRIMARY KEY,
    eaten_on TEXT NOT NULL,
    meal TEXT NOT NULL,
    food_id TEXT REFERENCES foods(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    servings REAL NOT NULL,
    calories REAL NOT NULL,
    protein_g REAL,
    carbs_g REAL,
    fat_g REAL,
    created_at TEXT NOT NULL
  );
  INSERT INTO food_entries_v8 SELECT id, eaten_on, meal, food_id, name, servings, calories, protein_g, carbs_g, fat_g, created_at FROM food_entries;
  DROP TABLE food_entries;
  ALTER TABLE food_entries_v8 RENAME TO food_entries;
  CREATE INDEX idx_food_entries_day ON food_entries(eaten_on);
  -- Quick adds (calories only, no food) stored unknown macros as 0: mark them unknown.
  UPDATE food_entries SET carbs_g = NULL, fat_g = NULL, protein_g = CASE WHEN protein_g = 0 THEN NULL ELSE protein_g END
    WHERE food_id IS NULL AND calories > 0 AND carbs_g = 0 AND fat_g = 0;
  `,
];

export const SCHEMA_VERSION = MIGRATIONS.length;

export async function migrate(db: Db): Promise<void> {
  await db.execAsync('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version', []);
  let version = row?.user_version ?? 0;

  if (version > SCHEMA_VERSION) {
    throw new AppError('errors.databaseNewer', { version, supported: SCHEMA_VERSION });
  }

  while (version < SCHEMA_VERSION) {
    const next = version + 1;
    await db.withTransactionAsync(async () => {
      await db.execAsync(MIGRATIONS[version]);
      await db.execAsync(`PRAGMA user_version = ${next}`);
    });
    version = next;
  }

  await syncExerciseLibrary(db);
}

/**
 * Upserts the built-in exercise library on every launch, so improved
 * instructions or new exercises ship with app updates. Custom exercises
 * (is_custom = 1) are never touched.
 */
export async function syncExerciseLibrary(db: Db): Promise<void> {
  await db.withTransactionAsync(async () => {
    for (const e of EXERCISE_SEED) {
      await db.runAsync(
        `INSERT INTO exercises (id, name, primary_muscle, secondary_muscles, equipment, load_type, mechanic,
           instructions, safety_notes, image_ref, is_custom, weight_increment_kg)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, 0, ?)
         ON CONFLICT(id) DO UPDATE SET
           name = excluded.name, primary_muscle = excluded.primary_muscle,
           secondary_muscles = excluded.secondary_muscles, equipment = excluded.equipment,
           load_type = excluded.load_type, mechanic = excluded.mechanic, instructions = excluded.instructions,
           safety_notes = excluded.safety_notes, weight_increment_kg = excluded.weight_increment_kg
         WHERE exercises.is_custom = 0`,
        [
          e.id,
          e.name,
          e.primaryMuscle,
          JSON.stringify(e.secondaryMuscles),
          e.equipment,
          e.loadType,
          e.mechanic,
          e.instructions,
          e.safetyNotes,
          e.weightIncrementKg,
        ],
      );
    }
  });
}
