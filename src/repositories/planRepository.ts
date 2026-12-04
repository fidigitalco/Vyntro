import { AppError, translate } from '../i18n';
import type { PlanTemplate } from '../data/templates';
import { DEFAULT_WEEKDAYS } from '../data/templates';
import type { Db } from '../db/types';
import type { Exercise, Plan, PlanDay, PlanExercise } from '../domain/models';
import { nowIso } from '../lib/dates';
import { newId } from '../lib/id';
import { exerciseFromRow, type ExerciseRow } from './exerciseRepository';
import { SETTINGS_KEYS, settingsRepository } from './settingsRepository';

export interface PlanDayDetail extends PlanDay {
  exercises: (PlanExercise & { exercise: Exercise })[];
}
export interface PlanDetail extends Plan {
  days: PlanDayDetail[];
}
export interface PlanSummary extends Plan {
  dayCount: number;
}

interface PlanRow {
  id: string;
  name: string;
  is_template: number;
  sort_order: number;
  created_at: string;
  updated_at: string;
}
const planFromRow = (r: PlanRow): Plan => ({
  id: r.id,
  name: r.name,
  isTemplate: r.is_template === 1,
  sortOrder: r.sort_order,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
});

interface DayRow {
  id: string;
  plan_id: string;
  name: string;
  weekday: number | null;
  sort_order: number;
}
const dayFromRow = (r: DayRow): PlanDay => ({
  id: r.id,
  planId: r.plan_id,
  name: r.name,
  weekday: r.weekday,
  sortOrder: r.sort_order,
});

interface PlanExerciseJoinRow extends ExerciseRow {
  pe_id: string;
  plan_day_id: string;
  exercise_id: string;
  pe_sort: number;
  target_sets: number;
  rep_min: number;
  rep_max: number;
  rest_seconds: number;
}

export interface ExerciseTargets {
  targetSets: number;
  repMin: number;
  repMax: number;
  restSeconds: number;
}

export function validateTargets(t: ExerciseTargets): AppError | null {
  if (!Number.isInteger(t.targetSets) || t.targetSets < 1 || t.targetSets > 10) return new AppError('errors.setsRange');
  if (!Number.isInteger(t.repMin) || t.repMin < 1 || t.repMin > 100) return new AppError('errors.repMinRange');
  if (!Number.isInteger(t.repMax) || t.repMax < t.repMin || t.repMax > 100) return new AppError('errors.repMaxRange');
  if (!Number.isInteger(t.restSeconds) || t.restSeconds < 0 || t.restSeconds > 600) return new AppError('errors.restRange');
  return null;
}

const validName = (name: string) => {
  const n = name.trim();
  if (n.length < 1 || n.length > 50) throw new AppError('errors.nameLength50');
  return n;
};

async function touchPlan(db: Db, planId: string) {
  await db.runAsync('UPDATE plans SET updated_at = ? WHERE id = ?', [nowIso(), planId]);
}

/** Swap sort_order of a row with its neighbour in the given direction. */
export async function moveInList(db: Db, table: string, parentCol: string, id: string, direction: -1 | 1) {
  const row = await db.getFirstAsync<{ parent: string; sort_order: number }>(
    `SELECT ${parentCol} AS parent, sort_order FROM ${table} WHERE id = ?`,
    [id],
  );
  if (!row) return;
  const siblings = await db.getAllAsync<{ id: string }>(
    `SELECT id FROM ${table} WHERE ${parentCol} = ? ORDER BY sort_order, rowid`,
    [row.parent],
  );
  const idx = siblings.findIndex((s) => s.id === id);
  const target = idx + direction;
  if (idx < 0 || target < 0 || target >= siblings.length) return;
  const ordered = siblings.map((s) => s.id);
  [ordered[idx], ordered[target]] = [ordered[target], ordered[idx]];
  await db.withTransactionAsync(async () => {
    for (let i = 0; i < ordered.length; i++) {
      await db.runAsync(`UPDATE ${table} SET sort_order = ? WHERE id = ?`, [i, ordered[i]]);
    }
  });
}

export const planRepository = {
  async list(db: Db): Promise<PlanSummary[]> {
    const rows = await db.getAllAsync<PlanRow & { day_count: number }>(
      `SELECT p.*, (SELECT COUNT(*) FROM plan_days d WHERE d.plan_id = p.id) AS day_count
       FROM plans p ORDER BY p.sort_order, p.created_at`,
      [],
    );
    return rows.map((r) => ({ ...planFromRow(r), dayCount: r.day_count }));
  },

  async count(db: Db): Promise<number> {
    return (await db.getFirstAsync<{ n: number }>('SELECT COUNT(*) AS n FROM plans', []))?.n ?? 0;
  },

  async get(db: Db, id: string): Promise<PlanDetail | null> {
    const plan = await db.getFirstAsync<PlanRow>('SELECT * FROM plans WHERE id = ?', [id]);
    if (!plan) return null;
    const days = await db.getAllAsync<DayRow>('SELECT * FROM plan_days WHERE plan_id = ? ORDER BY sort_order, rowid', [id]);
    const exRows = await db.getAllAsync<PlanExerciseJoinRow>(
      `SELECT e.*, pe.id AS pe_id, pe.plan_day_id, pe.exercise_id, pe.sort_order AS pe_sort,
         pe.target_sets, pe.rep_min, pe.rep_max, pe.rest_seconds
       FROM plan_exercises pe
       JOIN plan_days d ON d.id = pe.plan_day_id
       JOIN exercises e ON e.id = pe.exercise_id
       WHERE d.plan_id = ? ORDER BY pe.sort_order, pe.rowid`,
      [id],
    );
    return {
      ...planFromRow(plan),
      days: days.map((d) => ({
        ...dayFromRow(d),
        exercises: exRows
          .filter((r) => r.plan_day_id === d.id)
          .map((r) => ({
            id: r.pe_id,
            planDayId: r.plan_day_id,
            exerciseId: r.exercise_id,
            sortOrder: r.pe_sort,
            targetSets: r.target_sets,
            repMin: r.rep_min,
            repMax: r.rep_max,
            restSeconds: r.rest_seconds,
            exercise: exerciseFromRow(r),
          })),
      })),
    };
  },

  async getDay(db: Db, dayId: string): Promise<{ plan: PlanDetail; day: PlanDayDetail } | null> {
    const d = await db.getFirstAsync<DayRow>('SELECT * FROM plan_days WHERE id = ?', [dayId]);
    if (!d) return null;
    const plan = await this.get(db, d.plan_id);
    const day = plan?.days.find((x) => x.id === dayId);
    return plan && day ? { plan, day } : null;
  },

  async createBlank(db: Db, name: string): Promise<string> {
    const id = newId();
    const now = nowIso();
    const order = await this.count(db);
    await db.withTransactionAsync(async () => {
      await db.runAsync('INSERT INTO plans (id, name, is_template, sort_order, created_at, updated_at) VALUES (?, ?, 0, ?, ?, ?)', [
        id,
        validName(name),
        order,
        now,
        now,
      ]);
      await db.runAsync('INSERT INTO plan_days (id, plan_id, name, weekday, sort_order) VALUES (?, ?, ?, NULL, 0)', [
        newId(),
        id,
        translate('defaults.dayName', { n: 1 }),
      ]);
    });
    return id;
  },

  async createFromTemplate(db: Db, t: PlanTemplate): Promise<string> {
    const id = newId();
    const now = nowIso();
    const order = await this.count(db);
    const weekdays = DEFAULT_WEEKDAYS[t.days.length] ?? [];
    await db.withTransactionAsync(async () => {
      await db.runAsync('INSERT INTO plans (id, name, is_template, sort_order, created_at, updated_at) VALUES (?, ?, 0, ?, ?, ?)', [
        id,
        translate(`templates.plans.${t.id}.name`),
        order,
        now,
        now,
      ]);
      for (let i = 0; i < t.days.length; i++) {
        const dayId = newId();
        await db.runAsync('INSERT INTO plan_days (id, plan_id, name, weekday, sort_order) VALUES (?, ?, ?, ?, ?)', [
          dayId,
          id,
          translate(`templates.days.${t.days[i].nameKey}`),
          weekdays[i] ?? null,
          i,
        ]);
        for (let j = 0; j < t.days[i].exercises.length; j++) {
          const e = t.days[i].exercises[j];
          await db.runAsync(
            `INSERT INTO plan_exercises (id, plan_day_id, exercise_id, sort_order, target_sets, rep_min, rep_max, rest_seconds)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [newId(), dayId, e.exerciseId, j, e.sets, e.repMin, e.repMax, e.restSeconds],
          );
        }
      }
    });
    return id;
  },

  async rename(db: Db, id: string, name: string): Promise<void> {
    await db.runAsync('UPDATE plans SET name = ?, updated_at = ? WHERE id = ?', [validName(name), nowIso(), id]);
  },

  async duplicate(db: Db, id: string): Promise<string> {
    const src = await this.get(db, id);
    if (!src) throw new AppError('errors.planNotFound');
    const newPlanId = newId();
    const now = nowIso();
    const order = await this.count(db);
    await db.withTransactionAsync(async () => {
      await db.runAsync('INSERT INTO plans (id, name, is_template, sort_order, created_at, updated_at) VALUES (?, ?, 0, ?, ?, ?)', [
        newPlanId,
        translate('defaults.copySuffix', { name: src.name }).slice(0, 50),
        order,
        now,
        now,
      ]);
      for (const d of src.days) {
        const dayId = newId();
        await db.runAsync('INSERT INTO plan_days (id, plan_id, name, weekday, sort_order) VALUES (?, ?, ?, ?, ?)', [
          dayId,
          newPlanId,
          d.name,
          d.weekday,
          d.sortOrder,
        ]);
        for (const e of d.exercises) {
          await db.runAsync(
            `INSERT INTO plan_exercises (id, plan_day_id, exercise_id, sort_order, target_sets, rep_min, rep_max, rest_seconds)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [newId(), dayId, e.exerciseId, e.sortOrder, e.targetSets, e.repMin, e.repMax, e.restSeconds],
          );
        }
      }
    });
    return newPlanId;
  },

  /** Deleting a plan keeps workout history (workouts.plan_day_id is SET NULL). */
  async remove(db: Db, id: string): Promise<void> {
    await db.runAsync('DELETE FROM plans WHERE id = ?', [id]);
    if ((await this.getActivePlanId(db)) === id) await settingsRepository.remove(db, SETTINGS_KEYS.activePlanId);
  },

  async movePlan(db: Db, id: string, direction: -1 | 1): Promise<void> {
    const ids = (await db.getAllAsync<{ id: string }>('SELECT id FROM plans ORDER BY sort_order, created_at', [])).map((r) => r.id);
    const idx = ids.indexOf(id);
    const target = idx + direction;
    if (idx < 0 || target < 0 || target >= ids.length) return;
    [ids[idx], ids[target]] = [ids[target], ids[idx]];
    await db.withTransactionAsync(async () => {
      for (let i = 0; i < ids.length; i++) await db.runAsync('UPDATE plans SET sort_order = ? WHERE id = ?', [i, ids[i]]);
    });
  },

  async getActivePlanId(db: Db): Promise<string | null> {
    return settingsRepository.get<string | null>(db, SETTINGS_KEYS.activePlanId, null);
  },

  async setActivePlanId(db: Db, id: string | null): Promise<void> {
    if (id) await settingsRepository.set(db, SETTINGS_KEYS.activePlanId, id);
    else await settingsRepository.remove(db, SETTINGS_KEYS.activePlanId);
  },

  // ----- days -----
  async addDay(db: Db, planId: string, name: string): Promise<string> {
    const id = newId();
    const n = (await db.getFirstAsync<{ n: number }>('SELECT COUNT(*) AS n FROM plan_days WHERE plan_id = ?', [planId]))?.n ?? 0;
    if (n >= 7) throw new AppError('errors.maxPlanDays');
    await db.runAsync('INSERT INTO plan_days (id, plan_id, name, weekday, sort_order) VALUES (?, ?, ?, NULL, ?)', [
      id,
      planId,
      validName(name),
      n,
    ]);
    await touchPlan(db, planId);
    return id;
  },

  async renameDay(db: Db, dayId: string, name: string): Promise<void> {
    await db.runAsync('UPDATE plan_days SET name = ? WHERE id = ?', [validName(name), dayId]);
  },

  /**
   * Assign a weekday. A weekday can belong to only one day of a plan, so any
   * other day on that weekday becomes unscheduled (the session "moves").
   */
  async setDayWeekday(db: Db, dayId: string, weekday: number | null): Promise<void> {
    if (weekday !== null && (!Number.isInteger(weekday) || weekday < 0 || weekday > 6)) throw new AppError('errors.invalidWeekday');
    const d = await db.getFirstAsync<{ plan_id: string }>('SELECT plan_id FROM plan_days WHERE id = ?', [dayId]);
    if (!d) return;
    await db.withTransactionAsync(async () => {
      if (weekday !== null) {
        await db.runAsync('UPDATE plan_days SET weekday = NULL WHERE plan_id = ? AND weekday = ? AND id != ?', [
          d.plan_id,
          weekday,
          dayId,
        ]);
      }
      await db.runAsync('UPDATE plan_days SET weekday = ? WHERE id = ?', [weekday, dayId]);
    });
  },

  async removeDay(db: Db, dayId: string): Promise<void> {
    await db.runAsync('DELETE FROM plan_days WHERE id = ?', [dayId]);
  },

  async moveDay(db: Db, dayId: string, direction: -1 | 1): Promise<void> {
    await moveInList(db, 'plan_days', 'plan_id', dayId, direction);
  },

  // ----- exercises in a day -----
  async addExercise(db: Db, dayId: string, exerciseId: string, t: ExerciseTargets): Promise<void> {
    const err = validateTargets(t);
    if (err) throw err;
    const n = (await db.getFirstAsync<{ n: number }>('SELECT COUNT(*) AS n FROM plan_exercises WHERE plan_day_id = ?', [dayId]))?.n ?? 0;
    await db.runAsync(
      `INSERT INTO plan_exercises (id, plan_day_id, exercise_id, sort_order, target_sets, rep_min, rep_max, rest_seconds)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [newId(), dayId, exerciseId, n, t.targetSets, t.repMin, t.repMax, t.restSeconds],
    );
  },

  async updateExerciseTargets(db: Db, planExerciseId: string, t: ExerciseTargets): Promise<void> {
    const err = validateTargets(t);
    if (err) throw err;
    await db.runAsync('UPDATE plan_exercises SET target_sets = ?, rep_min = ?, rep_max = ?, rest_seconds = ? WHERE id = ?', [
      t.targetSets,
      t.repMin,
      t.repMax,
      t.restSeconds,
      planExerciseId,
    ]);
  },

  async removeExercise(db: Db, planExerciseId: string): Promise<void> {
    await db.runAsync('DELETE FROM plan_exercises WHERE id = ?', [planExerciseId]);
  },

  async moveExercise(db: Db, planExerciseId: string, direction: -1 | 1): Promise<void> {
    await moveInList(db, 'plan_exercises', 'plan_day_id', planExerciseId, direction);
  },
};
