/**
 * Rule-based, personal "what now?" guidance for today. Pure functions so the
 * same snapshot can later be sent to an AI coach for richer answers.
 * No medical advice — only arithmetic against the user's own targets.
 */
import { GENERIC_FOODS, type GenericFood } from '../data/foods';

export interface DayIntake {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  entries: number;
  /** Macros unknown in some entry: their totals are a minimum. */
  incomplete?: readonly string[];
}

export interface DayTargets {
  calories: number | null;
  proteinG: number | null;
  carbsG: number | null;
  fatG: number | null;
}

export type GuideTone = 'positive' | 'neutral' | 'attention';

export interface GuideTip {
  key:
    | 'nothingLogged'
    | 'proteinLeft'
    | 'proteinDone'
    | 'caloriesLeft'
    | 'caloriesOver'
    | 'carbsOver'
    | 'fatOver'
    | 'waterLeft'
    | 'waterDone'
    | 'trainingLeft'
    | 'trainingDone'
    | 'noTargets';
  tone: GuideTone;
  params?: Record<string, number>;
}

export interface GuideInputs {
  intake: DayIntake;
  targets: DayTargets;
  waterMl: number;
  waterTargetMl: number;
  workoutsThisWeek: number;
  daysPerWeek: number;
}

const OVER = 1.1;

export function dailyGuide(d: GuideInputs): GuideTip[] {
  const tips: GuideTip[] = [];
  const { intake: i, targets: t } = d;

  if (i.entries === 0) tips.push({ key: 'nothingLogged', tone: 'neutral' });

  if (t.proteinG) {
    const left = Math.round(t.proteinG - i.proteinG);
    // With unknown protein in some entry, the real total is higher: don't push for more.
    const proteinKnown = !i.incomplete?.includes('protein');
    if (left > 0) tips.push({ key: 'proteinLeft', tone: i.entries && proteinKnown ? 'attention' : 'neutral', params: { grams: left } });
    else tips.push({ key: 'proteinDone', tone: 'positive' });
  }

  if (t.calories) {
    if (i.calories > t.calories * OVER) tips.push({ key: 'caloriesOver', tone: 'attention', params: { kcal: Math.round(i.calories - t.calories) } });
    else if (i.calories < t.calories) tips.push({ key: 'caloriesLeft', tone: 'neutral', params: { kcal: Math.round(t.calories - i.calories) } });
  }
  if (t.carbsG && i.carbsG > t.carbsG * OVER) tips.push({ key: 'carbsOver', tone: 'attention', params: { grams: Math.round(i.carbsG - t.carbsG) } });
  if (t.fatG && i.fatG > t.fatG * OVER) tips.push({ key: 'fatOver', tone: 'attention', params: { grams: Math.round(i.fatG - t.fatG) } });
  if (!t.proteinG && !t.calories) tips.push({ key: 'noTargets', tone: 'neutral' });

  if (d.waterTargetMl > 0) {
    const left = d.waterTargetMl - d.waterMl;
    tips.push(left > 0 ? { key: 'waterLeft', tone: 'neutral', params: { ml: left } } : { key: 'waterDone', tone: 'positive' });
  }

  const sessionsLeft = d.daysPerWeek - d.workoutsThisWeek;
  tips.push(
    sessionsLeft > 0
      ? { key: 'trainingLeft', tone: 'neutral', params: { count: sessionsLeft } }
      : { key: 'trainingDone', tone: 'positive' },
  );
  return tips;
}

/** Lean, common protein sources from the built-in database. */
export const PROTEIN_IDEA_IDS = [
  'chicken_breast_cooked',
  'cottage_cheese_5',
  'greek_yogurt_2',
  'tuna_canned_water',
  'egg_whole',
  'turkey_breast_cooked',
  'beef_lean_cooked',
  'whey_protein',
] as const;

export interface FoodIdea {
  food: GenericFood;
  grams: number;
  proteinG: number;
  calories: number;
}

/**
 * Practical portions that cover (part of) the remaining protein. Each idea is
 * capped at the food's realistic max portion, so ideas are never absurd.
 */
export function proteinIdeas(remainingProteinG: number, count = 3): FoodIdea[] {
  if (!(remainingProteinG > 5)) return [];
  const ideas: FoodIdea[] = [];
  for (const id of PROTEIN_IDEA_IDS) {
    const food = GENERIC_FOODS.find((f) => f.id === id);
    if (!food || food.per100g.protein <= 0) continue;
    const defaultPortion = food.portions[0]?.grams ?? 100;
    const maxGrams = Math.max(defaultPortion * 2, 100);
    const needed = (remainingProteinG / food.per100g.protein) * 100;
    const grams = Math.max(10, Math.round(Math.min(needed, maxGrams) / 10) * 10);
    ideas.push({
      food,
      grams,
      proteinG: Math.round((food.per100g.protein * grams) / 100),
      calories: Math.round((food.per100g.kcal * grams) / 100),
    });
    if (ideas.length >= count) break;
  }
  return ideas;
}
