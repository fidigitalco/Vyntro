import { translate } from '../i18n';
import type { UnitSystem } from './models';

export const KG_PER_LB = 0.45359237;
export const CM_PER_IN = 2.54;
export const KM_PER_MI = 1.609344;
export const ML_PER_FL_OZ = 29.5735;
export const KJ_PER_KCAL = 4.184;

/**
 * Display units, chosen per metric in Settings → Units. Storage never changes:
 * kg, cm, km, ml and kcal everywhere; these only affect what the user sees and types.
 */
export type WeightUnit = 'kg' | 'lb';
/** Height and body measurements. 'in' shows height as ft/in. */
export type LengthUnit = 'cm' | 'in';
/** Cardio distance; pace (if shown) follows it: min/km or min/mi. */
export type DistanceUnit = 'km' | 'mi';
export type WaterUnit = 'ml' | 'l' | 'floz';
export type EnergyUnit = 'kcal' | 'kj';

export interface Units {
  weight: WeightUnit;
  length: LengthUnit;
  distance: DistanceUnit;
  water: WaterUnit;
  energy: EnergyUnit;
}

export const UNIT_PRESETS: Record<UnitSystem, Units> = {
  metric: { weight: 'kg', length: 'cm', distance: 'km', water: 'ml', energy: 'kcal' },
  imperial: { weight: 'lb', length: 'in', distance: 'mi', water: 'floz', energy: 'kcal' },
};

/**
 * Effective units: saved per-metric choices win; anything never saved follows the
 * profile's Metric/Imperial preset (so people who only ever picked a preset keep it).
 */
export function resolveUnits(saved: Partial<Units> | null | undefined, system: UnitSystem): Units {
  const preset = UNIT_PRESETS[system];
  if (!saved) return preset;
  const pick = <K extends keyof Units>(k: K, allowed: readonly Units[K][]): Units[K] =>
    saved[k] !== undefined && allowed.includes(saved[k] as Units[K]) ? (saved[k] as Units[K]) : preset[k];
  return {
    weight: pick('weight', ['kg', 'lb']),
    length: pick('length', ['cm', 'in']),
    distance: pick('distance', ['km', 'mi']),
    water: pick('water', ['ml', 'l', 'floz']),
    energy: pick('energy', ['kcal', 'kj']),
  };
}

/** The preset these units match exactly, or null for a custom mix. */
export function presetOf(u: Units): UnitSystem | null {
  return (Object.keys(UNIT_PRESETS) as UnitSystem[]).find((k) => (Object.keys(u) as (keyof Units)[]).every((m) => UNIT_PRESETS[k][m] === u[m])) ?? null;
}

export const kgToLb = (kg: number) => kg / KG_PER_LB;
export const lbToKg = (lb: number) => lb * KG_PER_LB;
export const cmToIn = (cm: number) => cm / CM_PER_IN;
export const inToCm = (inches: number) => inches * CM_PER_IN;

export function round(value: number, decimals = 1): number {
  const f = 10 ** decimals;
  return Math.round(value * f) / f;
}

/** Localised unit symbols (e.g. "кг" in Russian). */
export const weightUnit = (u: WeightUnit) => translate(u === 'kg' ? 'common.units.kg' : 'common.units.lb');
export const lengthUnit = (u: LengthUnit) => translate(u === 'cm' ? 'common.units.cm' : 'common.units.in');

/** Canonical kg → number in the user's unit. */
export const toDisplayWeight = (kg: number, u: WeightUnit) => round(u === 'kg' ? kg : kgToLb(kg), 1);
/** Number in the user's unit → canonical kg. */
export const fromDisplayWeight = (value: number, u: WeightUnit) => (u === 'kg' ? value : lbToKg(value));

export const toDisplayLength = (cm: number, u: LengthUnit) => round(u === 'cm' ? cm : cmToIn(cm), 1);
export const fromDisplayLength = (value: number, u: LengthUnit) => (u === 'cm' ? value : inToCm(value));

export function formatWeight(kg: number, u: WeightUnit): string {
  return `${toDisplayWeight(kg, u)} ${weightUnit(u)}`;
}

export function formatLength(cm: number, u: LengthUnit): string {
  return `${toDisplayLength(cm, u)} ${lengthUnit(u)}`;
}

/** Height: "180 cm", or "5 ft 11 in" when lengths are in inches. */
export function formatHeight(cm: number, u: LengthUnit): string {
  if (u === 'cm') return `${Math.round(cm)} ${lengthUnit(u)}`;
  let ft = Math.floor(cmToIn(cm) / 12);
  let inches = Math.round(cmToIn(cm) - ft * 12);
  if (inches === 12) {
    ft += 1;
    inches = 0;
  }
  return `${ft} ${translate('common.units.ft')} ${inches} ${translate('common.units.in')}`;
}

// ----- Water (stored in ml) -----
export const waterUnit = (u: WaterUnit) => translate(u === 'ml' ? 'water.ml' : u === 'l' ? 'water.l' : 'water.flOz');
/** ml → number in the user's unit: whole ml, litres to 2 decimals, whole fl oz. */
export const toDisplayWater = (ml: number, u: WaterUnit) => (u === 'ml' ? Math.round(ml) : u === 'l' ? round(ml / 1000, 2) : Math.round(ml / ML_PER_FL_OZ));
export const fromDisplayWater = (value: number, u: WaterUnit) => Math.round(u === 'ml' ? value : u === 'l' ? value * 1000 : value * ML_PER_FL_OZ);
/** Water as text without the unit: litres always keep 1–2 decimals ("2.0", "2.25"). */
export function waterNumber(ml: number, u: WaterUnit): string {
  const v = toDisplayWater(ml, u);
  return u === 'l' ? v.toFixed(2).replace(/(\.\d)0$/, '$1') : String(v);
}
export const formatWater = (ml: number, u: WaterUnit) => `${waterNumber(ml, u)} ${waterUnit(u)}`;
/** Quick-add buttons, in the user's unit. */
export const waterSteps = (u: WaterUnit): number[] => (u === 'ml' ? [250, 500] : u === 'l' ? [0.25, 0.5] : [8, 16]);
/** Allowed range for a typed daily water target (500–6000 ml), in the user's unit. */
export const waterTargetRange = (u: WaterUnit) => (u === 'ml' ? { min: 500, max: 6000 } : u === 'l' ? { min: 0.5, max: 6 } : { min: 17, max: 203 });
/** Allowed range for one typed drink (up to 5000 ml), in the user's unit. */
export const waterAmountRange = (u: WaterUnit) => (u === 'ml' ? { min: 1, max: 5000 } : u === 'l' ? { min: 0.01, max: 5 } : { min: 1, max: 170 });

// ----- Energy (stored in kcal) -----
export const kcalToKj = (kcal: number) => kcal * KJ_PER_KCAL;
export const kjToKcal = (kj: number) => kj / KJ_PER_KCAL;
export const energyUnit = (u: EnergyUnit) => translate(u === 'kcal' ? 'common.units.kcal' : 'common.units.kj');
/** kcal → whole number in the user's unit. */
export const toDisplayEnergy = (kcal: number, u: EnergyUnit) => Math.round(u === 'kcal' ? kcal : kcalToKj(kcal));
/** Number typed in the user's unit → kcal (not rounded). */
export const fromDisplayEnergy = (value: number, u: EnergyUnit) => (u === 'kcal' ? value : kjToKcal(value));
/** The one calorie formatter: "2100 kcal" / "8786 kJ". */
export const formatEnergy = (kcal: number, u: EnergyUnit) => `${toDisplayEnergy(kcal, u)} ${energyUnit(u)}`;

// ----- Distance (stored in km) -----
export const distanceUnit = (u: DistanceUnit) => translate(u === 'km' ? 'common.units.km' : 'common.units.mi');
export const toDisplayDistance = (km: number, u: DistanceUnit) => round(u === 'km' ? km : km / KM_PER_MI, 2);
export const fromDisplayDistance = (value: number, u: DistanceUnit) => (u === 'km' ? value : value * KM_PER_MI);
/** Pace follows distance: "min/km" or "min/mi". */
export const paceUnit = (u: DistanceUnit) => `${translate('common.units.min')}/${distanceUnit(u)}`;

/** Short summary for Settings, e.g. "kg · cm · km · kcal · ml". */
export function unitsSummary(u: Units): string {
  const len = u.length === 'cm' ? translate('common.units.cm') : `${translate('common.units.ft')}/${translate('common.units.in')}`;
  return [weightUnit(u.weight), len, distanceUnit(u.distance), energyUnit(u.energy), waterUnit(u.water)].join(' · ');
}

/**
 * Parse a user-typed decimal number. Accepts comma decimal separators.
 * Returns null for empty / invalid / out-of-range input.
 */
export function parseDecimal(text: string, opts: { min?: number; max?: number } = {}): number | null {
  const cleaned = text.trim().replace(',', '.');
  if (cleaned === '' || !/^\d*\.?\d+$|^\d+\.?$/.test(cleaned)) return null;
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return null;
  if (opts.min !== undefined && n < opts.min) return null;
  if (opts.max !== undefined && n > opts.max) return null;
  return n;
}

/** Signed weight change in the user's unit, e.g. "+1.2 kg" / "−0.8 lb". */
export function formatSignedWeight(kg: number, u: WeightUnit): string {
  const sign = kg > 0 ? '+' : kg < 0 ? '−' : '';
  return `${sign}${toDisplayWeight(Math.abs(kg), u)} ${weightUnit(u)}`;
}

/** Body-fat is stored as a percentage; every other measurement site in cm. */
export const isPercentSite = (site: string) => site === 'body_fat';
export const toDisplayMeasurement = (site: string, value: number, u: LengthUnit) => (isPercentSite(site) ? round(value, 1) : toDisplayLength(value, u));
export const fromDisplayMeasurement = (site: string, value: number, u: LengthUnit) => (isPercentSite(site) ? value : fromDisplayLength(value, u));
export const measurementUnit = (site: string, u: LengthUnit) => (isPercentSite(site) ? '%' : lengthUnit(u));
