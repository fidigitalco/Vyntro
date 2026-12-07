import { translate } from '../i18n';
import type { Exercise, UnitSystem } from './models';
import { round } from './units';

/**
 * Cardio sets reuse the set columns: reps = minutes, weightKg = distance in km
 * (0 = not logged). Distance is shown in km or miles by the unit system.
 */
export const KM_PER_MI = 1.609344;

export const isCardio = (e: Pick<Exercise, 'loadType'>) => e.loadType === 'cardio';

export const distanceUnit = (u: UnitSystem) => translate(u === 'metric' ? 'common.units.km' : 'common.units.mi');
export const toDisplayDistance = (km: number, u: UnitSystem) => round(u === 'metric' ? km : km / KM_PER_MI, 2);
export const fromDisplayDistance = (value: number, u: UnitSystem) => (u === 'metric' ? value : value * KM_PER_MI);

/** "5 km · 30 min", or "30 min" when no distance was logged. */
export function formatCardioSet(s: { weightKg: number; reps: number }, u: UnitSystem): string {
  const minutes = `${s.reps} ${translate('common.units.min')}`;
  return s.weightKg > 0 ? `${toDisplayDistance(s.weightKg, u)} ${distanceUnit(u)} · ${minutes}` : minutes;
}
