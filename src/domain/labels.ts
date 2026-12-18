import { translate } from '../i18n';
import type { Equipment, ExerciseEquipment, ExerciseLoadType, Experience, FocusArea, Goal, Meal, MeasurementSite, MuscleGroup } from './models';

/**
 * Display labels for domain enums, in the current language. Components should
 * also call `useT()` so they re-render when the language changes.
 */

export const GOALS: Goal[] = ['build_muscle', 'get_stronger', 'lose_fat', 'maintain'];
export const EXPERIENCES: Experience[] = ['beginner', 'intermediate', 'advanced'];
export const PROFILE_EQUIPMENT: Equipment[] = ['full_gym', 'dumbbells', 'bodyweight', 'mixed'];
export const EXERCISE_EQUIPMENT: ExerciseEquipment[] = [
  'barbell', 'dumbbell', 'machine', 'cable', 'smith', 'bodyweight', 'kettlebell', 'band', 'trx', 'ball', 'medicine_ball', 'pullup_bar', 'other',
];

/** Equipment you can have at home: these exercises show under the "Home" filter. */
export const HOME_EQUIPMENT: readonly ExerciseEquipment[] = ['bodyweight', 'dumbbell', 'kettlebell', 'band', 'trx', 'ball', 'medicine_ball', 'pullup_bar', 'other'];
export const isHomeExercise = (e: { equipment: ExerciseEquipment }) => HOME_EQUIPMENT.includes(e.equipment);

export const goalLabel = (g: Goal) => translate(`common.goals.${g}.title`);
export const goalDescription = (g: Goal) => translate(`common.goals.${g}.description`);
export const experienceLabel = (e: Experience) => translate(`common.experience.${e}.title`);
export const experienceDescription = (e: Experience) => translate(`common.experience.${e}.description`);
export const equipmentLabel = (e: Equipment) => translate(`common.equipmentProfile.${e}.title`);
export const equipmentDescription = (e: Equipment) => translate(`common.equipmentProfile.${e}.description`);

export const muscleLabel = (m: MuscleGroup | FocusArea) => translate(`common.muscles.${m}`);
export const exerciseEquipmentLabel = (e: ExerciseEquipment) => translate(`common.equipment.${e}`);
export const loadTypeLabel = (l: ExerciseLoadType) => translate(`common.loadType.${l}`);
export const loadTypeShortLabel = (l: ExerciseLoadType) => translate(`common.loadTypeShort.${l}`);
export const mechanicLabel = (m: 'compound' | 'isolation') => translate(`common.mechanic.${m}`);
export const mealLabel = (m: Meal) => translate(`common.meals.${m}`);
export const measurementLabel = (s: MeasurementSite) => translate(`common.measurementSites.${s}`);

type WeekdayKey = 'd0' | 'd1' | 'd2' | 'd3' | 'd4' | 'd5' | 'd6';
/** 0 = Monday … 6 = Sunday. */
export const weekdayShort = (i: number) => translate(`common.weekdaysShort.d${i}` as `common.weekdaysShort.${WeekdayKey}`);
export const weekdayLong = (i: number) => translate(`common.weekdaysLong.d${i}` as `common.weekdaysLong.${WeekdayKey}`);

/** Human-readable focus summary. Empty list means all muscle groups equally. */
export const focusSummary = (areas: FocusArea[]) =>
  areas.length === 0 ? translate('common.allMuscleGroups') : areas.map((a) => muscleLabel(a)).join(', ');
