import { translate } from '../i18n';
import type { Exercise } from './models';
import { distanceUnit, toDisplayDistance, toDisplayWeight, weightUnit, type Units } from './units';

export { distanceUnit, fromDisplayDistance, KM_PER_MI, paceUnit, toDisplayDistance } from './units';

/**
 * Cardio sets reuse the set columns: reps = minutes, weightKg = distance in km
 * (0 = not logged). Distance is shown in km or miles (Settings → Units → distance).
 */

export const isCardio = (e: Pick<Exercise, 'loadType'>) => e.loadType === 'cardio';

/** "5 km · 30 min", or "30 min" when no distance was logged. */
export function formatCardioSet(s: { weightKg: number; reps: number }, u: Pick<Units, 'distance'>): string {
  const minutes = `${s.reps} ${translate('common.units.min')}`;
  return s.weightKg > 0 ? `${toDisplayDistance(s.weightKg, u.distance)} ${distanceUnit(u.distance)} · ${minutes}` : minutes;
}

/** Holds (plank, wall sit): reps hold seconds, weightKg is optional added load. */
export const isTimed = (e: Pick<Exercise, 'loadType'>) => e.loadType === 'timed';

/** "45 s", or "+10 kg × 45 s" with added load. */
export function formatTimedSet(s: { weightKg: number; reps: number }, u: Pick<Units, 'weight'>): string {
  const secs = `${s.reps} ${translate('common.units.sec')}`;
  return s.weightKg > 0 ? `+${toDisplayWeight(s.weightKg, u.weight)} ${weightUnit(u.weight)} × ${secs}` : secs;
}

/** One logged set as text, for any kind of exercise. */
export function formatSet(e: Pick<Exercise, 'loadType'>, s: { weightKg: number; reps: number }, u: Pick<Units, 'weight' | 'distance'>): string {
  if (isCardio(e)) return formatCardioSet(s, u);
  if (isTimed(e)) return formatTimedSet(s, u);
  return s.weightKg > 0 ? `${toDisplayWeight(s.weightKg, u.weight)}×${s.reps}` : `${s.reps}`;
}
