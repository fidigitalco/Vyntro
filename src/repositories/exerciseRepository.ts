import { AppError } from '../i18n';
import type { Db, SqlParam } from '../db/types';
import type { Exercise, ExerciseEquipment, MuscleGroup } from '../domain/models';
import { newId } from '../lib/id';

export interface ExerciseRow {
  id: string;
  name: string;
  primary_muscle: MuscleGroup;
  secondary_muscles: string;
  equipment: ExerciseEquipment;
  load_type: Exercise['loadType'];
  mechanic: Exercise['mechanic'];
  instructions: string;
  safety_notes: string;
  image_ref: string | null;
  is_custom: number;
  weight_increment_kg: number;
}

export function exerciseFromRow(r: ExerciseRow): Exercise {
  let secondary: MuscleGroup[] = [];
  try {
    secondary = JSON.parse(r.secondary_muscles);
  } catch {
    secondary = [];
  }
  return {
    id: r.id,
    name: r.name,
    primaryMuscle: r.primary_muscle,
    secondaryMuscles: secondary,
    equipment: r.equipment,
    loadType: r.load_type,
    mechanic: r.mechanic,
    instructions: r.instructions,
    safetyNotes: r.safety_notes,
    imageRef: r.image_ref,
    isCustom: r.is_custom === 1,
    weightIncrementKg: r.weight_increment_kg,
  };
}

export interface ExerciseFilter {
  search?: string;
  muscle?: MuscleGroup | null;
  equipment?: ExerciseEquipment | null;
}

export type CustomExerciseInput = Pick<
  Exercise,
  'name' | 'primaryMuscle' | 'secondaryMuscles' | 'equipment' | 'loadType' | 'mechanic' | 'weightIncrementKg'
> & { instructions?: string };

export const exerciseRepository = {
  async list(db: Db, f: ExerciseFilter = {}): Promise<Exercise[]> {
    const where = ['archived = 0'];
    const params: SqlParam[] = [];
    if (f.search?.trim()) {
      where.push('name LIKE ?');
      params.push(`%${f.search.trim()}%`);
    }
    if (f.muscle) {
      where.push('primary_muscle = ?');
      params.push(f.muscle);
    }
    if (f.equipment) {
      where.push('equipment = ?');
      params.push(f.equipment);
    }
    const rows = await db.getAllAsync<ExerciseRow>(
      `SELECT * FROM exercises WHERE ${where.join(' AND ')} ORDER BY name COLLATE NOCASE`,
      params,
    );
    return rows.map(exerciseFromRow);
  },

  async get(db: Db, id: string): Promise<Exercise | null> {
    const r = await db.getFirstAsync<ExerciseRow>('SELECT * FROM exercises WHERE id = ?', [id]);
    return r ? exerciseFromRow(r) : null;
  },

  async createCustom(db: Db, input: CustomExerciseInput): Promise<Exercise> {
    const name = input.name.trim();
    if (name.length < 2 || name.length > 60) throw new AppError('errors.exerciseName');
    if (!(input.weightIncrementKg > 0 && input.weightIncrementKg <= 20)) throw new AppError('errors.incrementRange');
    const id = newId();
    await db.runAsync(
      `INSERT INTO exercises (id, name, primary_muscle, secondary_muscles, equipment, load_type, mechanic,
         instructions, safety_notes, is_custom, weight_increment_kg)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, '', 1, ?)`,
      [
        id,
        name,
        input.primaryMuscle,
        JSON.stringify(input.secondaryMuscles.filter((m) => m !== input.primaryMuscle)),
        input.equipment,
        input.loadType,
        input.mechanic,
        input.instructions?.trim() ?? '',
        input.weightIncrementKg,
      ],
    );
    return (await this.get(db, id))!;
  },

  /** Custom exercises are archived, not deleted, so logged history stays intact. */
  async archiveCustom(db: Db, id: string): Promise<void> {
    await db.runAsync('UPDATE exercises SET archived = 1 WHERE id = ? AND is_custom = 1', [id]);
  },
};
