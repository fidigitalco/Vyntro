import type { Meal } from '../domain/models';

/** Sensible default meal from the time of day. */
export function mealForNow(d = new Date()): Meal {
  const h = d.getHours();
  if (h < 11) return 'breakfast';
  if (h < 16) return 'lunch';
  if (h < 21) return 'dinner';
  return 'snacks';
}
