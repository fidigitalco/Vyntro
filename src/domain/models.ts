/**
 * Core domain models. All physical quantities are stored in canonical
 * metric units (kg, cm, grams, kcal) and converted only at the UI edge.
 * IDs are UUID strings so records can be synced later without remapping.
 */

export type Goal = 'build_muscle' | 'get_stronger' | 'lose_fat' | 'maintain';
export type Experience = 'beginner' | 'intermediate' | 'advanced';
export type Equipment = 'full_gym' | 'dumbbells' | 'bodyweight' | 'mixed';
export type UnitSystem = 'metric' | 'imperial';
export type Sex = 'male' | 'female';
/** How fast to move toward the goal weight (only used for lose_fat and build_muscle). */
export type GoalPace = 'slow' | 'moderate' | 'fast';
export const GOAL_PACES: readonly GoalPace[] = ['slow', 'moderate', 'fast'];

/** Body areas to protect. Plans swap exercises that load them for gentler ones. */
export const LIMITATIONS = ['shoulder', 'lower_back', 'knee', 'wrist_elbow'] as const;
export type Limitation = (typeof LIMITATIONS)[number];

/** Session length choices in minutes; null = no limit. */
export const SESSION_MINUTES = [30, 45, 60, 90] as const;

export const MUSCLE_GROUPS = [
  'chest',
  'back',
  'shoulders',
  'biceps',
  'triceps',
  'quads',
  'hamstrings',
  'glutes',
  'calves',
  'core',
  'forearms',
  'adductors',
  'abductors',
  'neck',
] as const;
export type MuscleGroup = (typeof MUSCLE_GROUPS)[number];

/** The main groups: weekly volume and plan focus are tracked for these (the smaller ones above are shown, not tracked). */
export const MAIN_MUSCLE_GROUPS = ['chest', 'back', 'shoulders', 'biceps', 'triceps', 'quads', 'hamstrings', 'glutes', 'calves', 'core'] as const satisfies readonly MuscleGroup[];
export type MainMuscleGroup = (typeof MAIN_MUSCLE_GROUPS)[number];

/** Focus areas use the same muscle groups as volume tracking. Empty list = all groups, no priority. */
export const FOCUS_AREAS = MAIN_MUSCLE_GROUPS;
export type FocusArea = MainMuscleGroup;

export interface Profile {
  /** Optional display name, stored only on this device. */
  name: string | null;
  goal: Goal;
  experience: Experience;
  daysPerWeek: number;
  equipment: Equipment;
  unitSystem: UnitSystem;
  birthYear: number | null;
  heightCm: number | null;
  sex: Sex | null;
  targetWeightKg: number | null;
  focusAreas: FocusArea[];
  /** Injuries or sore areas to protect (empty = none). */
  limitations: Limitation[];
  /** Preferred length of one workout in minutes; null = no limit. */
  sessionMinutes: number | null;
  goalPace: GoalPace;
  /** User-editable daily targets. null = no target set. */
  calorieTarget: number | null;
  proteinTargetG: number | null;
  carbsTargetG: number | null;
  fatTargetG: number | null;
  progressionEnabled: boolean;
  onboardingCompletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * cardio: a set is minutes (stored in reps) plus an optional distance in km (stored in weightKg).
 * timed: a hold (plank, wall sit) — a set is seconds (stored in reps), weightKg is optional added load.
 */
export type ExerciseLoadType = 'weighted' | 'bodyweight' | 'assisted' | 'cardio' | 'timed';
export type Mechanic = 'compound' | 'isolation';
export type ExerciseEquipment =
  | 'barbell'
  | 'dumbbell'
  | 'machine'
  | 'cable'
  | 'bodyweight'
  | 'kettlebell'
  | 'band'
  | 'smith'
  | 'trx'
  | 'ball'
  | 'medicine_ball'
  | 'pullup_bar'
  | 'other';

export interface Exercise {
  id: string;
  name: string;
  primaryMuscle: MuscleGroup;
  secondaryMuscles: MuscleGroup[];
  equipment: ExerciseEquipment;
  loadType: ExerciseLoadType;
  mechanic: Mechanic;
  instructions: string;
  safetyNotes: string;
  imageRef: string | null;
  isCustom: boolean;
  /** Smallest sensible load jump for this exercise, in kg. */
  weightIncrementKg: number;
}

export interface Plan {
  id: string;
  name: string;
  isTemplate: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface PlanDay {
  id: string;
  planId: string;
  name: string;
  /** 0 = Monday … 6 = Sunday; null = unscheduled. */
  weekday: number | null;
  sortOrder: number;
}

export interface PlanExercise {
  id: string;
  planDayId: string;
  exerciseId: string;
  sortOrder: number;
  targetSets: number;
  repMin: number;
  repMax: number;
  restSeconds: number;
}

export type WorkoutStatus = 'active' | 'completed' | 'discarded';

export interface Workout {
  id: string;
  planDayId: string | null;
  name: string;
  startedAt: string;
  endedAt: string | null;
  status: WorkoutStatus;
  notes: string;
}

export interface WorkoutExercise {
  id: string;
  workoutId: string;
  exerciseId: string;
  sortOrder: number;
  targetSets: number;
  repMin: number;
  repMax: number;
  restSeconds: number;
}

export interface WorkoutSet {
  id: string;
  workoutExerciseId: string;
  setIndex: number;
  /**
   * Load in kg. For bodyweight exercises this is *added* load (0 = none);
   * for assisted exercises it is the assistance amount; for cardio it is the distance in km.
   */
  weightKg: number;
  /** Reps; for cardio, minutes. */
  reps: number;
  /** Optional rating of perceived exertion, 1–10. */
  rpe: number | null;
  completed: boolean;
  isWarmup: boolean;
  completedAt: string | null;
}

export interface BodyWeightEntry {
  id: string;
  measuredOn: string; // YYYY-MM-DD
  weightKg: number;
}

export const MEASUREMENT_SITES = ['waist', 'chest', 'shoulders', 'hips', 'arms', 'thighs', 'calves', 'body_fat'] as const;
export type MeasurementSite = (typeof MEASUREMENT_SITES)[number];

export interface BodyMeasurement {
  id: string;
  measuredOn: string;
  site: MeasurementSite;
  valueCm: number;
}

export type Meal = 'breakfast' | 'lunch' | 'dinner' | 'snacks';

export interface Food {
  id: string;
  name: string;
  servingSize: number;
  servingUnit: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  isFavorite: boolean;
  lastUsedAt: string | null;
}

/** A diary entry stores a nutrition snapshot so later food edits don't rewrite history. */
export interface FoodEntry {
  id: string;
  eatenOn: string;
  meal: Meal;
  foodId: string | null;
  name: string;
  servings: number;
  calories: number;
  /** null = unknown (e.g. a calories-only quick add), never shown as 0. */
  proteinG: number | null;
  carbsG: number | null;
  fatG: number | null;
}
