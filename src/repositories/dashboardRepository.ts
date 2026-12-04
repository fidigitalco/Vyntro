import type { Db } from '../db/types';
import type { Macro } from './foodRepository';

export interface DayNutritionTotals {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  entries: number;
  /** Macros unknown in some entry today: those totals are a minimum. */
  incomplete: Macro[];
}

export interface WorkoutSummaryRow {
  id: string;
  name: string;
  startedAt: string;
  endedAt: string | null;
  completedSets: number;
}

export const dashboardRepository = {
  async nutritionTotals(db: Db, day: string): Promise<DayNutritionTotals> {
    const r = await db.getFirstAsync<{
      calories: number | null;
      protein: number | null;
      carbs: number | null;
      fat: number | null;
      n: number;
      np: number | null;
      nc: number | null;
      nf: number | null;
    }>(
      `SELECT SUM(calories) AS calories, SUM(protein_g) AS protein, SUM(carbs_g) AS carbs, SUM(fat_g) AS fat, COUNT(*) AS n,
         SUM(protein_g IS NULL) AS np, SUM(carbs_g IS NULL) AS nc, SUM(fat_g IS NULL) AS nf
       FROM food_entries WHERE eaten_on = ?`,
      [day],
    );
    return {
      calories: r?.calories ?? 0,
      proteinG: r?.protein ?? 0,
      carbsG: r?.carbs ?? 0,
      fatG: r?.fat ?? 0,
      entries: r?.n ?? 0,
      incomplete: [r?.np ? 'protein' : null, r?.nc ? 'carbs' : null, r?.nf ? 'fat' : null].filter((m): m is Macro => m !== null),
    };
  },

  /** Completed workouts whose start is on/after `sinceIso`. */
  async completedWorkoutCount(db: Db, sinceIso: string): Promise<number> {
    const r = await db.getFirstAsync<{ n: number }>(
      `SELECT COUNT(*) AS n FROM workouts WHERE status = 'completed' AND started_at >= ?`,
      [sinceIso],
    );
    return r?.n ?? 0;
  },

  async lastCompletedWorkout(db: Db): Promise<WorkoutSummaryRow | null> {
    return db.getFirstAsync<WorkoutSummaryRow>(
      `SELECT w.id, w.name, w.started_at AS startedAt, w.ended_at AS endedAt,
         (SELECT COUNT(*) FROM workout_exercises we JOIN workout_sets s ON s.workout_exercise_id = we.id
          WHERE we.workout_id = w.id AND s.completed = 1 AND s.is_warmup = 0) AS completedSets
       FROM workouts w WHERE w.status = 'completed' ORDER BY w.started_at DESC LIMIT 1`,
      [],
    );
  },
};
