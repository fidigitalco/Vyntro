import { AppError } from '../i18n';
import type { Db } from '../db/types';
import type { Exercise } from '../domain/models';
import { nowIso, weekdayIndex } from '../lib/dates';
import { newId } from '../lib/id';
import { exerciseFromRow, type ExerciseRow } from './exerciseRepository';
import { moveInList, planRepository, validateTargets, type ExerciseTargets, type PlanDayDetail } from './planRepository';

/**
 * Per-date training programs for the calendar. A saved program for a date
 * overrides the active plan's day for that weekday; without one, the plan day
 * is shown as the default. Nothing here ever starts a workout.
 */

export interface ProgramExercise extends ExerciseTargets {
  id: string;
  exerciseId: string;
  exercise: Exercise;
}

export interface DayProgram {
  id: string;
  day: string;
  name: string;
  notes: string | null;
  isRest: boolean;
  /** Plan day this program was copied from (keeps workout comparisons working). */
  planDayId: string | null;
  exercises: ProgramExercise[];
}

/** What the calendar shows for a date. */
export type ResolvedDay =
  | { source: 'custom'; program: DayProgram; name: string; isRest: boolean; exercises: ProgramExercise[] }
  | { source: 'plan'; planName: string; planDay: PlanDayDetail; name: string; isRest: false; exercises: ProgramExercise[] }
  | { source: 'none'; name: null; isRest: false; exercises: [] };

interface ProgramRow {
  id: string;
  day: string;
  name: string;
  notes: string | null;
  is_rest: number;
  plan_day_id: string | null;
}

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const checkDay = (day: string) => {
  if (!DAY_RE.test(day)) throw new AppError('errors.invalidDate');
};
const cleanName = (name: string) => {
  const n = name.trim();
  if (n.length < 1 || n.length > 50) throw new AppError('errors.nameLength50');
  return n;
};

/** Weekday (0 = Monday) of a YYYY-MM-DD date in local time. */
export const weekdayOfDay = (day: string) => {
  const [y, m, d] = day.split('-').map(Number);
  return weekdayIndex(new Date(y, m - 1, d));
};

const fromPlanDay = (d: PlanDayDetail): ProgramExercise[] =>
  d.exercises.map((e) => ({
    id: e.id,
    exerciseId: e.exerciseId,
    exercise: e.exercise,
    targetSets: e.targetSets,
    repMin: e.repMin,
    repMax: e.repMax,
    restSeconds: e.restSeconds,
  }));

async function touch(db: Db, id: string) {
  await db.runAsync('UPDATE day_programs SET updated_at = ? WHERE id = ?', [nowIso(), id]);
}

export const dayProgramRepository = {
  async get(db: Db, day: string): Promise<DayProgram | null> {
    const p = await db.getFirstAsync<ProgramRow>('SELECT * FROM day_programs WHERE day = ?', [day]);
    if (!p) return null;
    const rows = await db.getAllAsync<
      ExerciseRow & { dpe_id: string; exercise_id: string; target_sets: number; rep_min: number; rep_max: number; rest_seconds: number }
    >(
      `SELECT e.*, x.id AS dpe_id, x.exercise_id, x.target_sets, x.rep_min, x.rep_max, x.rest_seconds
       FROM day_program_exercises x JOIN exercises e ON e.id = x.exercise_id
       WHERE x.program_id = ? ORDER BY x.sort_order, x.rowid`,
      [p.id],
    );
    return {
      id: p.id,
      day: p.day,
      name: p.name,
      notes: p.notes,
      isRest: p.is_rest === 1,
      planDayId: p.plan_day_id,
      exercises: rows.map((r) => ({
        id: r.dpe_id,
        exerciseId: r.exercise_id,
        exercise: exerciseFromRow(r),
        targetSets: r.target_sets,
        repMin: r.rep_min,
        repMax: r.rep_max,
        restSeconds: r.rest_seconds,
      })),
    };
  },

  /** The active plan's day scheduled on this date's weekday, if any. */
  async planDayFor(db: Db, day: string): Promise<{ planName: string; planDay: PlanDayDetail } | null> {
    const activeId = await planRepository.getActivePlanId(db);
    const plan = activeId ? await planRepository.get(db, activeId) : null;
    const wd = weekdayOfDay(day);
    const planDay = plan?.days.find((d) => d.weekday === wd);
    return plan && planDay ? { planName: plan.name, planDay } : null;
  },

  async resolve(db: Db, day: string): Promise<ResolvedDay> {
    const program = await this.get(db, day);
    if (program) return { source: 'custom', program, name: program.name, isRest: program.isRest, exercises: program.isRest ? [] : program.exercises };
    const fromPlan = await this.planDayFor(db, day);
    if (fromPlan) {
      return { source: 'plan', planName: fromPlan.planName, planDay: fromPlan.planDay, name: fromPlan.planDay.name, isRest: false, exercises: fromPlan.planDay.exercises.length ? fromPlanDay(fromPlan.planDay) : [] };
    }
    return { source: 'none', name: null, isRest: false, exercises: [] };
  },

  /**
   * Creates the program for a date if it doesn't exist. Optionally copies a
   * plan day (name + exercises + targets). Returns the program id.
   */
  async ensure(db: Db, day: string, opts: { name: string; copyFrom?: PlanDayDetail | null; isRest?: boolean }): Promise<string> {
    checkDay(day);
    const existing = await db.getFirstAsync<{ id: string }>('SELECT id FROM day_programs WHERE day = ?', [day]);
    if (existing) return existing.id;
    const id = newId();
    const now = nowIso();
    const name = cleanName(opts.copyFrom?.name ?? opts.name);
    await db.withTransactionAsync(async () => {
      await db.runAsync(
        'INSERT INTO day_programs (id, day, name, notes, is_rest, plan_day_id, created_at, updated_at) VALUES (?, ?, ?, NULL, ?, ?, ?, ?)',
        [id, day, name, opts.isRest ? 1 : 0, opts.copyFrom?.id ?? null, now, now],
      );
      const list = opts.copyFrom?.exercises ?? [];
      for (let i = 0; i < list.length; i++) {
        const e = list[i];
        await db.runAsync(
          `INSERT INTO day_program_exercises (id, program_id, exercise_id, sort_order, target_sets, rep_min, rep_max, rest_seconds)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [newId(), id, e.exerciseId, i, e.targetSets, e.repMin, e.repMax, e.restSeconds],
        );
      }
    });
    return id;
  },

  /** Replaces the date's program with a copy of a plan day. */
  async replaceWithPlanDay(db: Db, day: string, planDay: PlanDayDetail): Promise<string> {
    await this.clear(db, day);
    return this.ensure(db, day, { name: planDay.name, copyFrom: planDay });
  },

  async rename(db: Db, day: string, name: string): Promise<void> {
    await db.runAsync('UPDATE day_programs SET name = ?, updated_at = ? WHERE day = ?', [cleanName(name), nowIso(), day]);
  },

  async setNotes(db: Db, day: string, notes: string): Promise<void> {
    const n = notes.trim().slice(0, 500);
    await db.runAsync('UPDATE day_programs SET notes = ?, updated_at = ? WHERE day = ?', [n || null, nowIso(), day]);
  },

  async setRest(db: Db, day: string, isRest: boolean, defaultName: string): Promise<void> {
    const id = await this.ensure(db, day, { name: defaultName, isRest });
    await db.runAsync('UPDATE day_programs SET is_rest = ?, updated_at = ? WHERE id = ?', [isRest ? 1 : 0, nowIso(), id]);
  },

  /** Removes the date's own program; the calendar falls back to the plan day. */
  async clear(db: Db, day: string): Promise<void> {
    await db.runAsync('DELETE FROM day_programs WHERE day = ?', [day]);
  },

  async addExercise(db: Db, day: string, exerciseId: string, t: ExerciseTargets, defaultName: string): Promise<void> {
    const err = validateTargets(t);
    if (err) throw err;
    const id = await this.ensure(db, day, { name: defaultName });
    const r = await db.getFirstAsync<{ n: number }>('SELECT COALESCE(MAX(sort_order) + 1, 0) AS n FROM day_program_exercises WHERE program_id = ?', [id]);
    await db.runAsync(
      `INSERT INTO day_program_exercises (id, program_id, exercise_id, sort_order, target_sets, rep_min, rep_max, rest_seconds)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [newId(), id, exerciseId, r?.n ?? 0, t.targetSets, t.repMin, t.repMax, t.restSeconds],
    );
    await db.runAsync('UPDATE day_programs SET is_rest = 0 WHERE id = ?', [id]);
    await touch(db, id);
  },

  async updateTargets(db: Db, programExerciseId: string, t: ExerciseTargets): Promise<void> {
    const err = validateTargets(t);
    if (err) throw err;
    await db.runAsync('UPDATE day_program_exercises SET target_sets = ?, rep_min = ?, rep_max = ?, rest_seconds = ? WHERE id = ?', [
      t.targetSets,
      t.repMin,
      t.repMax,
      t.restSeconds,
      programExerciseId,
    ]);
  },

  async removeExercise(db: Db, programExerciseId: string): Promise<void> {
    await db.runAsync('DELETE FROM day_program_exercises WHERE id = ?', [programExerciseId]);
  },

  async moveExercise(db: Db, programExerciseId: string, direction: -1 | 1): Promise<void> {
    await moveInList(db, 'day_program_exercises', 'program_id', programExerciseId, direction);
  },

  /** Programs saved for dates in [from, to] (for calendar marks). */
  async inRange(db: Db, from: string, to: string): Promise<{ day: string; isRest: boolean; exercises: number }[]> {
    const rows = await db.getAllAsync<{ day: string; is_rest: number; n: number }>(
      `SELECT p.day, p.is_rest, (SELECT COUNT(*) FROM day_program_exercises x WHERE x.program_id = p.id) AS n
       FROM day_programs p WHERE p.day BETWEEN ? AND ? ORDER BY p.day`,
      [from, to],
    );
    return rows.map((r) => ({ day: r.day, isRest: r.is_rest === 1, exercises: r.n }));
  },
};
