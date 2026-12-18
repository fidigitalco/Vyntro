import { AppError, translate } from '../i18n';
import type { Db, SqlParam } from '../db/types';
import type { Exercise, Workout, WorkoutExercise, WorkoutSet } from '../domain/models';
import type { SessionPerformance } from '../domain/progression';
import type { VolumeSetInput } from '../domain/volume';
import { exerciseBest, mergeBest, type ExerciseBest, type StatExercise } from '../domain/workoutStats';
import { nowIso } from '../lib/dates';
import { newId } from '../lib/id';
import { exerciseFromRow, type ExerciseRow } from './exerciseRepository';
import { planRepository, validateTargets, type ExerciseTargets } from './planRepository';

export interface WorkoutExerciseDetail extends WorkoutExercise {
  exercise: Exercise;
  sets: WorkoutSet[];
}
export interface WorkoutDetail {
  workout: Workout;
  exercises: WorkoutExerciseDetail[];
}

interface WorkoutRow {
  id: string;
  plan_day_id: string | null;
  name: string;
  started_at: string;
  ended_at: string | null;
  status: Workout['status'];
  notes: string;
}
const workoutFromRow = (r: WorkoutRow): Workout => ({
  id: r.id,
  planDayId: r.plan_day_id,
  name: r.name,
  startedAt: r.started_at,
  endedAt: r.ended_at,
  status: r.status,
  notes: r.notes,
});

interface SetRow {
  id: string;
  workout_exercise_id: string;
  set_index: number;
  weight_kg: number;
  reps: number;
  rpe: number | null;
  completed: number;
  is_warmup: number;
  completed_at: string | null;
}
const setFromRow = (r: SetRow): WorkoutSet => ({
  id: r.id,
  workoutExerciseId: r.workout_exercise_id,
  setIndex: r.set_index,
  weightKg: r.weight_kg,
  reps: r.reps,
  rpe: r.rpe,
  completed: r.completed === 1,
  isWarmup: r.is_warmup === 1,
  completedAt: r.completed_at,
});

interface WeJoinRow extends ExerciseRow {
  we_id: string;
  workout_id: string;
  exercise_id: string;
  we_sort: number;
  target_sets: number;
  rep_min: number;
  rep_max: number;
  rest_seconds: number;
}

export interface WorkoutHistoryItem {
  id: string;
  name: string;
  startedAt: string;
  endedAt: string | null;
  workingSets: number;
  exerciseCount: number;
  volumeKg: number;
}

export interface SetPatch {
  weightKg?: number;
  reps?: number;
  rpe?: number | null;
  completed?: boolean;
  isWarmup?: boolean;
}

export function validateSetPatch(p: SetPatch): AppError | null {
  if (p.weightKg !== undefined && !(p.weightKg >= 0 && p.weightKg <= 1000)) return new AppError('errors.weightRange');
  if (p.reps !== undefined && !(Number.isInteger(p.reps) && p.reps >= 0 && p.reps <= 1000)) return new AppError('errors.repsRange');
  if (p.rpe !== undefined && p.rpe !== null && !(p.rpe >= 1 && p.rpe <= 10)) return new AppError('errors.rpeRange');
  return null;
}

/** Last completed working weight for an exercise, used to prefill new sets. */
async function lastWorkingWeight(db: Db, exerciseId: string): Promise<number> {
  const r = await db.getFirstAsync<{ w: number }>(
    `SELECT MAX(s.weight_kg) AS w FROM workout_sets s
     JOIN workout_exercises we ON we.id = s.workout_exercise_id
     JOIN workouts w ON w.id = we.workout_id
     WHERE we.exercise_id = ? AND s.completed = 1 AND s.is_warmup = 0 AND w.status = 'completed'
       AND w.id = (
         SELECT w2.id FROM workouts w2 JOIN workout_exercises we2 ON we2.workout_id = w2.id
         WHERE we2.exercise_id = ? AND w2.status = 'completed' ORDER BY w2.started_at DESC LIMIT 1
       )`,
    [exerciseId, exerciseId],
  );
  return r?.w ?? 0;
}

async function insertWorkoutExercise(db: Db, workoutId: string, exerciseId: string, sortOrder: number, t: ExerciseTargets) {
  const weId = newId();
  await db.runAsync(
    `INSERT INTO workout_exercises (id, workout_id, exercise_id, sort_order, target_sets, rep_min, rep_max, rest_seconds)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [weId, workoutId, exerciseId, sortOrder, t.targetSets, t.repMin, t.repMax, t.restSeconds],
  );
  const weight = await lastWorkingWeight(db, exerciseId);
  for (let i = 0; i < t.targetSets; i++) {
    await db.runAsync(
      'INSERT INTO workout_sets (id, workout_exercise_id, set_index, weight_kg, reps, completed) VALUES (?, ?, ?, ?, 0, 0)',
      [newId(), weId, i, weight],
    );
  }
}

async function reindexSets(db: Db, weId: string) {
  const ids = await db.getAllAsync<{ id: string }>('SELECT id FROM workout_sets WHERE workout_exercise_id = ? ORDER BY set_index, rowid', [weId]);
  for (let i = 0; i < ids.length; i++) await db.runAsync('UPDATE workout_sets SET set_index = ? WHERE id = ?', [i, ids[i].id]);
}

export const DEFAULT_TARGETS: ExerciseTargets = { targetSets: 3, repMin: 8, repMax: 12, restSeconds: 90 };

export const workoutRepository = {
  async getActiveId(db: Db): Promise<string | null> {
    const r = await db.getFirstAsync<{ id: string }>(
      "SELECT id FROM workouts WHERE status = 'active' ORDER BY started_at DESC LIMIT 1",
      [],
    );
    return r?.id ?? null;
  },

  /** Start a session from a plan day (copies its exercises and targets) or an empty one. */
  async start(
    db: Db,
    opts: {
      planDayId?: string | null;
      name?: string;
      /** A calendar program; its plan day (if copied from one) is kept for comparisons. */
      program?: { id?: string; planDayId?: string | null; name: string; exercises: (ExerciseTargets & { exerciseId: string })[] };
    },
  ): Promise<string> {
    if (await this.getActiveId(db)) throw new AppError('errors.workoutInProgress');
    const id = newId();
    let name = opts.name?.trim() || translate('defaults.workoutName');
    const dayInfo = opts.planDayId ? await planRepository.getDay(db, opts.planDayId) : null;
    if (dayInfo) name = dayInfo.day.name;
    if (opts.program) name = opts.program.name;
    const list = opts.program?.exercises ?? dayInfo?.day.exercises ?? [];
    await db.withTransactionAsync(async () => {
      await db.runAsync(
        "INSERT INTO workouts (id, plan_day_id, day_program_id, name, started_at, status) VALUES (?, ?, ?, ?, ?, 'active')",
        [id, dayInfo ? dayInfo.day.id : (opts.program?.planDayId ?? null), opts.program?.id ?? null, name, nowIso()],
      );
      for (let i = 0; i < list.length; i++) await insertWorkoutExercise(db, id, list[i].exerciseId, i, list[i]);
    });
    return id;
  },

  async get(db: Db, workoutId: string): Promise<WorkoutDetail | null> {
    const w = await db.getFirstAsync<WorkoutRow>('SELECT * FROM workouts WHERE id = ?', [workoutId]);
    if (!w) return null;
    const exRows = await db.getAllAsync<WeJoinRow>(
      `SELECT e.*, we.id AS we_id, we.workout_id, we.exercise_id, we.sort_order AS we_sort,
         we.target_sets, we.rep_min, we.rep_max, we.rest_seconds
       FROM workout_exercises we JOIN exercises e ON e.id = we.exercise_id
       WHERE we.workout_id = ? ORDER BY we.sort_order, we.rowid`,
      [workoutId],
    );
    const sets = await db.getAllAsync<SetRow>(
      `SELECT s.* FROM workout_sets s JOIN workout_exercises we ON we.id = s.workout_exercise_id
       WHERE we.workout_id = ? ORDER BY s.set_index, s.rowid`,
      [workoutId],
    );
    return {
      workout: workoutFromRow(w),
      exercises: exRows.map((r) => ({
        id: r.we_id,
        workoutId: r.workout_id,
        exerciseId: r.exercise_id,
        sortOrder: r.we_sort,
        targetSets: r.target_sets,
        repMin: r.rep_min,
        repMax: r.rep_max,
        restSeconds: r.rest_seconds,
        exercise: exerciseFromRow(r),
        sets: sets.filter((s) => s.workout_exercise_id === r.we_id).map(setFromRow),
      })),
    };
  },

  async rename(db: Db, workoutId: string, name: string): Promise<void> {
    const n = name.trim();
    if (!n || n.length > 50) throw new AppError('errors.nameLength50');
    await db.runAsync('UPDATE workouts SET name = ? WHERE id = ?', [n, workoutId]);
  },

  async setNotes(db: Db, workoutId: string, notes: string): Promise<void> {
    await db.runAsync('UPDATE workouts SET notes = ? WHERE id = ?', [notes.trim().slice(0, 1000), workoutId]);
  },

  async addExercise(db: Db, workoutId: string, exerciseId: string, t: ExerciseTargets = DEFAULT_TARGETS): Promise<void> {
    const err = validateTargets(t);
    if (err) throw err;
    const n = (await db.getFirstAsync<{ n: number }>('SELECT COUNT(*) AS n FROM workout_exercises WHERE workout_id = ?', [workoutId]))?.n ?? 0;
    await db.withTransactionAsync(() => insertWorkoutExercise(db, workoutId, exerciseId, n, t));
  },

  async removeExercise(db: Db, weId: string): Promise<void> {
    await db.runAsync('DELETE FROM workout_exercises WHERE id = ?', [weId]);
  },

  async moveExercise(db: Db, weId: string, direction: -1 | 1): Promise<void> {
    const row = await db.getFirstAsync<{ workout_id: string }>('SELECT workout_id FROM workout_exercises WHERE id = ?', [weId]);
    if (!row) return;
    const ids = (
      await db.getAllAsync<{ id: string }>('SELECT id FROM workout_exercises WHERE workout_id = ? ORDER BY sort_order, rowid', [row.workout_id])
    ).map((r) => r.id);
    const idx = ids.indexOf(weId);
    const target = idx + direction;
    if (target < 0 || target >= ids.length) return;
    [ids[idx], ids[target]] = [ids[target], ids[idx]];
    await db.withTransactionAsync(async () => {
      for (let i = 0; i < ids.length; i++) await db.runAsync('UPDATE workout_exercises SET sort_order = ? WHERE id = ?', [i, ids[i]]);
    });
  },

  /** Adds a set that copies the previous set's weight (a sensible default). */
  async addSet(db: Db, weId: string): Promise<void> {
    const last = await db.getFirstAsync<SetRow>(
      'SELECT * FROM workout_sets WHERE workout_exercise_id = ? ORDER BY set_index DESC LIMIT 1',
      [weId],
    );
    const n = (await db.getFirstAsync<{ n: number }>('SELECT COUNT(*) AS n FROM workout_sets WHERE workout_exercise_id = ?', [weId]))?.n ?? 0;
    if (n >= 20) throw new AppError('errors.maxSets');
    await db.runAsync(
      'INSERT INTO workout_sets (id, workout_exercise_id, set_index, weight_kg, reps, completed) VALUES (?, ?, ?, ?, 0, 0)',
      [newId(), weId, n, last?.weight_kg ?? 0],
    );
  },

  async updateSet(db: Db, setId: string, patch: SetPatch): Promise<void> {
    const err = validateSetPatch(patch);
    if (err) throw err;
    const cols: string[] = [];
    const params: SqlParam[] = [];
    if (patch.weightKg !== undefined) {
      cols.push('weight_kg = ?');
      params.push(Math.round(patch.weightKg * 100) / 100);
    }
    if (patch.reps !== undefined) {
      cols.push('reps = ?');
      params.push(patch.reps);
    }
    if (patch.rpe !== undefined) {
      cols.push('rpe = ?');
      params.push(patch.rpe);
    }
    if (patch.isWarmup !== undefined) {
      cols.push('is_warmup = ?');
      params.push(patch.isWarmup ? 1 : 0);
    }
    if (patch.completed !== undefined) {
      cols.push('completed = ?', 'completed_at = ?');
      params.push(patch.completed ? 1 : 0, patch.completed ? nowIso() : null);
    }
    if (!cols.length) return;
    params.push(setId);
    await db.runAsync(`UPDATE workout_sets SET ${cols.join(', ')} WHERE id = ?`, params);
  },

  async deleteSet(db: Db, setId: string): Promise<void> {
    const r = await db.getFirstAsync<{ workout_exercise_id: string }>('SELECT workout_exercise_id FROM workout_sets WHERE id = ?', [setId]);
    if (!r) return;
    await db.withTransactionAsync(async () => {
      await db.runAsync('DELETE FROM workout_sets WHERE id = ?', [setId]);
      await reindexSets(db, r.workout_exercise_id);
    });
  },

  /**
   * Finish a workout. Unchecked sets are removed and exercises with no
   * completed sets are dropped, so history only contains what was done.
   */
  async complete(db: Db, workoutId: string): Promise<void> {
    const done = await db.getFirstAsync<{ n: number }>(
      `SELECT COUNT(*) AS n FROM workout_sets s JOIN workout_exercises we ON we.id = s.workout_exercise_id
       WHERE we.workout_id = ? AND s.completed = 1`,
      [workoutId],
    );
    if (!done?.n) throw new AppError('errors.noSetsDone');
    await db.withTransactionAsync(async () => {
      await db.runAsync(
        'DELETE FROM workout_sets WHERE completed = 0 AND workout_exercise_id IN (SELECT id FROM workout_exercises WHERE workout_id = ?)',
        [workoutId],
      );
      await db.runAsync(
        'DELETE FROM workout_exercises WHERE workout_id = ? AND id NOT IN (SELECT DISTINCT workout_exercise_id FROM workout_sets)',
        [workoutId],
      );
      const wes = await db.getAllAsync<{ id: string }>('SELECT id FROM workout_exercises WHERE workout_id = ?', [workoutId]);
      for (const we of wes) await reindexSets(db, we.id);
      await db.runAsync("UPDATE workouts SET status = 'completed', ended_at = ? WHERE id = ?", [nowIso(), workoutId]);
    });
  },

  async discard(db: Db, workoutId: string): Promise<void> {
    await db.runAsync('DELETE FROM workouts WHERE id = ?', [workoutId]);
  },

  /** Delete a completed workout from history. */
  async remove(db: Db, workoutId: string): Promise<void> {
    await db.runAsync('DELETE FROM workouts WHERE id = ?', [workoutId]);
  },

  /** Completed workouts, newest first. `sinceIso` hides older ones (free-version history window). */
  async history(db: Db, limit = 50, offset = 0, sinceIso: string | null = null): Promise<WorkoutHistoryItem[]> {
    return db.getAllAsync<WorkoutHistoryItem>(
      `SELECT w.id, w.name, w.started_at AS startedAt, w.ended_at AS endedAt,
         COALESCE(SUM(CASE WHEN s.completed = 1 AND s.is_warmup = 0 THEN 1 ELSE 0 END), 0) AS workingSets,
         COUNT(DISTINCT we.id) AS exerciseCount,
         COALESCE(ROUND(SUM(CASE WHEN s.completed = 1 AND s.is_warmup = 0 AND e.load_type NOT IN ('assisted', 'cardio', 'timed')
           THEN s.weight_kg * s.reps ELSE 0 END)), 0) AS volumeKg
       FROM workouts w
       LEFT JOIN workout_exercises we ON we.workout_id = w.id
       LEFT JOIN exercises e ON e.id = we.exercise_id
       LEFT JOIN workout_sets s ON s.workout_exercise_id = we.id
       WHERE w.status = 'completed' AND (? IS NULL OR w.started_at >= ?)
       GROUP BY w.id ORDER BY w.started_at DESC LIMIT ? OFFSET ?`,
      [sinceIso, sinceIso, limit, offset],
    );
  },

  /** Completed workouts that started before `beforeIso` (hidden by the free history window). */
  async countCompletedBefore(db: Db, beforeIso: string): Promise<number> {
    const r = await db.getFirstAsync<{ n: number }>(
      `SELECT COUNT(*) AS n FROM workouts WHERE status = 'completed' AND started_at < ?`,
      [beforeIso],
    );
    return r?.n ?? 0;
  },

  /** Completed workouts that started in [fromIso, toIso). For the calendar. */
  async completedBetween(db: Db, fromIso: string, toIso: string): Promise<WorkoutHistoryItem[]> {
    return db.getAllAsync<WorkoutHistoryItem>(
      `SELECT w.id, w.name, w.started_at AS startedAt, w.ended_at AS endedAt,
         COALESCE(SUM(CASE WHEN s.completed = 1 AND s.is_warmup = 0 THEN 1 ELSE 0 END), 0) AS workingSets,
         COUNT(DISTINCT we.id) AS exerciseCount, 0 AS volumeKg
       FROM workouts w
       LEFT JOIN workout_exercises we ON we.workout_id = w.id
       LEFT JOIN workout_sets s ON s.workout_exercise_id = we.id
       WHERE w.status = 'completed' AND w.started_at >= ? AND w.started_at < ?
       GROUP BY w.id ORDER BY w.started_at`,
      [fromIso, toIso],
    );
  },

  /**
   * Completed working sets for one exercise, grouped by session, most
   * recent first. Feeds the progression engine and strength history.
   */
  async exerciseSessions(
    db: Db,
    exerciseId: string,
    opts: { excludeWorkoutId?: string; beforeIso?: string; limit?: number } = {},
  ): Promise<(SessionPerformance & { workoutId: string })[]> {
    const rows = await db.getAllAsync<{ workout_id: string; started_at: string; weight_kg: number; reps: number; rpe: number | null }>(
      `SELECT w.id AS workout_id, w.started_at, s.weight_kg, s.reps, s.rpe
       FROM workout_sets s
       JOIN workout_exercises we ON we.id = s.workout_exercise_id
       JOIN workouts w ON w.id = we.workout_id
       WHERE we.exercise_id = ? AND w.status = 'completed' AND s.completed = 1 AND s.is_warmup = 0
         AND w.id != ? AND w.started_at < ?
       ORDER BY w.started_at DESC, s.set_index`,
      [exerciseId, opts.excludeWorkoutId ?? '', opts.beforeIso ?? '9999'],
    );
    const sessions: (SessionPerformance & { workoutId: string })[] = [];
    for (const r of rows) {
      let s = sessions[sessions.length - 1];
      if (!s || s.workoutId !== r.workout_id) {
        if (opts.limit && sessions.length >= opts.limit) break;
        s = { workoutId: r.workout_id, date: r.started_at, sets: [] };
        sessions.push(s);
      }
      s.sets.push({ weightKg: r.weight_kg, reps: r.reps, rpe: r.rpe });
    }
    return sessions;
  },

  /** Best performance per exercise across all completed workouts started before `beforeIso`. */
  async bestsBefore(db: Db, exerciseIds: string[], beforeIso: string): Promise<Map<string, ExerciseBest>> {
    const map = new Map<string, ExerciseBest>();
    if (!exerciseIds.length) return map;
    const rows = await db.getAllAsync<{ exercise_id: string; load_type: Exercise['loadType']; name: string; workout_id: string; weight_kg: number; reps: number }>(
      `SELECT we.exercise_id, e.load_type, e.name, w.id AS workout_id, s.weight_kg, s.reps
       FROM workout_sets s
       JOIN workout_exercises we ON we.id = s.workout_exercise_id
       JOIN workouts w ON w.id = we.workout_id
       JOIN exercises e ON e.id = we.exercise_id
       WHERE w.status = 'completed' AND s.completed = 1 AND s.is_warmup = 0 AND w.started_at < ?
         AND we.exercise_id IN (${exerciseIds.map(() => '?').join(',')})`,
      [beforeIso, ...exerciseIds],
    );
    const byKey = new Map<string, StatExercise>();
    for (const r of rows) {
      const key = `${r.exercise_id}|${r.workout_id}`;
      const se = byKey.get(key) ?? { exerciseId: r.exercise_id, name: r.name, loadType: r.load_type, sets: [] };
      se.sets.push({ weightKg: r.weight_kg, reps: r.reps, completed: true, isWarmup: false });
      byKey.set(key, se);
    }
    for (const se of byKey.values()) map.set(se.exerciseId, mergeBest(map.get(se.exerciseId), exerciseBest(se)));
    return map;
  },

  /** The most recent completed session of the same plan day (or same name for ad-hoc workouts). */
  async previousComparable(db: Db, w: Workout): Promise<WorkoutDetail | null> {
    const r = w.planDayId
      ? await db.getFirstAsync<{ id: string }>(
          "SELECT id FROM workouts WHERE status = 'completed' AND plan_day_id = ? AND started_at < ? AND id != ? ORDER BY started_at DESC LIMIT 1",
          [w.planDayId, w.startedAt, w.id],
        )
      : await db.getFirstAsync<{ id: string }>(
          "SELECT id FROM workouts WHERE status = 'completed' AND plan_day_id IS NULL AND name = ? AND started_at < ? AND id != ? ORDER BY started_at DESC LIMIT 1",
          [w.name, w.startedAt, w.id],
        );
    return r ? this.get(db, r.id) : null;
  },

  /** Completed working sets in a time window, shaped for weekly volume analysis. */
  async volumeSets(db: Db, sinceIso: string, untilIso: string): Promise<VolumeSetInput[]> {
    const rows = await db.getAllAsync<{
      exercise_id: string;
      name: string;
      primary_muscle: VolumeSetInput['primaryMuscle'];
      secondary_muscles: string;
      workout_id: string;
      completed: number;
      is_warmup: number;
    }>(
      `SELECT e.id AS exercise_id, e.name, e.primary_muscle, e.secondary_muscles, w.id AS workout_id, s.completed, s.is_warmup
       FROM workout_sets s
       JOIN workout_exercises we ON we.id = s.workout_exercise_id
       JOIN workouts w ON w.id = we.workout_id
       JOIN exercises e ON e.id = we.exercise_id
       WHERE w.status = 'completed' AND w.started_at >= ? AND w.started_at < ? AND e.load_type != 'cardio'`,
      [sinceIso, untilIso],
    );
    return rows.map((r) => {
      let secondary: VolumeSetInput['secondaryMuscles'] = [];
      try {
        secondary = JSON.parse(r.secondary_muscles);
      } catch {
        secondary = [];
      }
      return {
        exerciseId: r.exercise_id,
        exerciseName: r.name,
        primaryMuscle: r.primary_muscle,
        secondaryMuscles: secondary,
        workoutId: r.workout_id,
        completed: r.completed === 1,
        isWarmup: r.is_warmup === 1,
      };
    });
  },

  /** Start times of completed workouts since a date (for consistency charts). */
  async completedStarts(db: Db, sinceIso: string): Promise<string[]> {
    const rows = await db.getAllAsync<{ started_at: string }>(
      "SELECT started_at FROM workouts WHERE status = 'completed' AND started_at >= ? ORDER BY started_at",
      [sinceIso],
    );
    return rows.map((r) => r.started_at);
  },

  /** Exercise IDs the user has logged at least once, with session counts. */
  /** Lifts with history (cardio is left out: its sets are minutes and distance, not load). */
  async loggedExercises(db: Db): Promise<{ exerciseId: string; name: string; sessions: number; lastAt: string }[]> {
    return db.getAllAsync(
      `SELECT e.id AS exerciseId, e.name, COUNT(DISTINCT w.id) AS sessions, MAX(w.started_at) AS lastAt
       FROM workout_exercises we JOIN workouts w ON w.id = we.workout_id JOIN exercises e ON e.id = we.exercise_id
       WHERE w.status = 'completed' AND e.load_type != 'cardio' GROUP BY e.id ORDER BY lastAt DESC`,
      [],
    );
  },
};
