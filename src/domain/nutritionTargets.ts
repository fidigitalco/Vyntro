import type { Goal, GoalPace, Sex } from './models';

/**
 * Starting-point nutrition estimates. These are deliberately simple and are
 * always presented to the user as editable estimates, not prescriptions.
 *
 * BMR: Mifflin–St Jeor. When sex is not provided we use the midpoint of the
 * male (+5) and female (−161) constants, i.e. −78, and say so in the UI.
 */

export interface TargetInputs {
  goal: Goal;
  daysPerWeek: number;
  weightKg: number | null;
  heightCm: number | null;
  age: number | null;
  sex: Sex | null;
  /** Speed toward the goal weight; default 'moderate'. Used for lose_fat and build_muscle. */
  pace?: GoalPace;
}

export interface NutritionTargets {
  /** null when we lack weight/height/age to estimate energy needs. */
  calories: number | null;
  /** null when body weight is unknown. */
  proteinG: number | null;
  carbsG: number | null;
  fatG: number | null;
  /** True if the sex-neutral BMR constant was used. */
  usedSexNeutralFormula: boolean;
  /** The intermediate numbers, so the UI can show how each target was derived. */
  breakdown: {
    proteinPerKg: number;
    bmr: number | null;
    activityFactor: number | null;
    /** Calories burned per day (BMR × activity). */
    tdee: number | null;
    /** Daily kcal added (+) or removed (−) for the goal. */
    goalDelta: number | null;
    /** Expected weight change per week for the chosen pace (kg, signed); null when not applicable. */
    weeklyKg: number | null;
    /** True when the deficit was reduced so calories stay at or above resting needs. */
    limitedByFloor: boolean;
  };
}

export function bmrMifflinStJeor(weightKg: number, heightCm: number, age: number, sex: Sex | null): number {
  const constant = sex === 'male' ? 5 : sex === 'female' ? -161 : -78;
  return 10 * weightKg + 6.25 * heightCm - 5 * age + constant;
}

/** Rough activity multiplier from planned training days only. */
export function activityFactor(daysPerWeek: number): number {
  if (daysPerWeek <= 1) return 1.2;
  if (daysPerWeek <= 3) return 1.375;
  if (daysPerWeek <= 5) return 1.55;
  return 1.725;
}

/** ~7700 kcal per kg of body fat. */
const KCAL_PER_KG = 7700;

/** Fat loss: kg per week. A deficit of more than 25% of daily needs is never used. */
export const LOSS_KG_PER_WEEK: Record<GoalPace, number> = { slow: 0.25, moderate: 0.5, fast: 0.75 };
/** Muscle gain: daily surplus in kcal (most of a bigger surplus ends up as fat). */
export const GAIN_SURPLUS: Record<GoalPace, number> = { slow: 150, moderate: 300, fast: 500 };
/** Muscle gain: rough kg per week the surplus means. */
export const GAIN_KG_PER_WEEK: Record<GoalPace, number> = { slow: 0.1, moderate: 0.25, fast: 0.4 };
const MAX_DEFICIT_SHARE = 0.25;
const MIN_CALORIES = 1200;

/** Pace only changes calories for these goals. */
export const goalUsesPace = (goal: Goal) => goal === 'lose_fat' || goal === 'build_muscle';

/** Daily kcal change for the goal and pace, and the expected weekly weight change. */
export function goalAdjustment(goal: Goal, pace: GoalPace, tdee: number, bmr: number) {
  switch (goal) {
    case 'lose_fat': {
      const wanted = (LOSS_KG_PER_WEEK[pace] * KCAL_PER_KG) / 7;
      const floor = Math.max(bmr, MIN_CALORIES);
      const deficit = Math.max(0, Math.min(wanted, tdee * MAX_DEFICIT_SHARE, tdee - floor));
      return { delta: -deficit, weeklyKg: -((deficit * 7) / KCAL_PER_KG), limitedByFloor: deficit < wanted - 1 };
    }
    case 'build_muscle':
      return { delta: GAIN_SURPLUS[pace], weeklyKg: GAIN_KG_PER_WEEK[pace], limitedByFloor: false };
    case 'get_stronger':
      return { delta: tdee * 0.05, weeklyKg: null, limitedByFloor: false };
    default:
      return { delta: 0, weeklyKg: null, limitedByFloor: false };
  }
}

/** Weeks to reach the target weight at the given weekly change; null when it can't be estimated. */
export function weeksToTarget(currentKg: number | null, targetKg: number | null, weeklyKg: number | null): number | null {
  if (!currentKg || !targetKg || !weeklyKg) return null;
  const diff = targetKg - currentKg;
  // Moving away from the target (e.g. gaining while the target is lower): no estimate.
  if (Math.abs(diff) < 0.5 || Math.sign(diff) !== Math.sign(weeklyKg)) return null;
  return Math.ceil(diff / weeklyKg);
}

/** Protein g per kg body weight; within commonly cited 1.6–2.2 g/kg guidance. */
const PROTEIN_G_PER_KG: Record<Goal, number> = {
  build_muscle: 1.8,
  get_stronger: 1.8,
  lose_fat: 2.0,
  maintain: 1.6,
};

const roundTo = (n: number, step: number) => Math.round(n / step) * step;

export function estimateTargets(input: TargetInputs): NutritionTargets {
  const { weightKg, heightCm, age, sex, goal, daysPerWeek } = input;
  const pace = input.pace ?? 'moderate';

  const proteinG = weightKg ? roundTo(weightKg * PROTEIN_G_PER_KG[goal], 5) : null;

  const proteinPerKg = PROTEIN_G_PER_KG[goal];

  if (!weightKg || !heightCm || !age) {
    return {
      calories: null,
      proteinG,
      carbsG: null,
      fatG: null,
      usedSexNeutralFormula: false,
      breakdown: { proteinPerKg, bmr: null, activityFactor: null, tdee: null, goalDelta: null, weeklyKg: null, limitedByFloor: false },
    };
  }

  const bmr = bmrMifflinStJeor(weightKg, heightCm, age, sex);
  const af = activityFactor(daysPerWeek);
  const tdee = bmr * af;
  const adj = goalAdjustment(goal, pace, tdee, bmr);
  const calories = roundTo(tdee + adj.delta, 50);

  // Fat: ~25% of calories, but never below ~0.6 g/kg.
  const fatG = roundTo(Math.max((calories * 0.25) / 9, weightKg * 0.6), 5);
  const remaining = calories - (proteinG ?? 0) * 4 - fatG * 9;
  const carbsG = Math.max(0, roundTo(remaining / 4, 5));

  return {
    calories,
    proteinG,
    carbsG,
    fatG,
    usedSexNeutralFormula: sex === null,
    breakdown: {
      proteinPerKg,
      bmr: Math.round(bmr),
      activityFactor: af,
      tdee: Math.round(tdee),
      goalDelta: Math.round(adj.delta),
      weeklyKg: adj.weeklyKg === null ? null : Math.round(adj.weeklyKg * 100) / 100,
      limitedByFloor: adj.limitedByFloor,
    },
  };
}

/**
 * Daily targets to show. When carbs or fat were never set but a calorie target exists, they are
 * worked out from it the same way as the estimate: fat ≈ 25% of calories, carbs fill the rest.
 */
export function effectiveTargets(p: {
  calorieTarget: number | null;
  proteinTargetG: number | null;
  carbsTargetG: number | null;
  fatTargetG: number | null;
}): { calories: number | null; proteinG: number | null; carbsG: number | null; fatG: number | null; derived: boolean } {
  const calories = p.calorieTarget;
  if (!calories || (p.carbsTargetG !== null && p.fatTargetG !== null)) {
    return { calories, proteinG: p.proteinTargetG, carbsG: p.carbsTargetG, fatG: p.fatTargetG, derived: false };
  }
  const fatG = p.fatTargetG ?? roundTo((calories * 0.25) / 9, 5);
  const carbsG = p.carbsTargetG ?? Math.max(0, roundTo((calories - (p.proteinTargetG ?? 0) * 4 - fatG * 9) / 4, 5));
  return { calories, proteinG: p.proteinTargetG, carbsG, fatG, derived: true };
}

export function ageFromBirthYear(birthYear: number | null, now = new Date()): number | null {
  return birthYear ? now.getFullYear() - birthYear : null;
}
