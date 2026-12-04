import { translate } from '../i18n';
import type { UnitSystem } from './models';

export const KG_PER_LB = 0.45359237;
export const CM_PER_IN = 2.54;

export const kgToLb = (kg: number) => kg / KG_PER_LB;
export const lbToKg = (lb: number) => lb * KG_PER_LB;
export const cmToIn = (cm: number) => cm / CM_PER_IN;
export const inToCm = (inches: number) => inches * CM_PER_IN;

export function round(value: number, decimals = 1): number {
  const f = 10 ** decimals;
  return Math.round(value * f) / f;
}

/** Localised unit symbols (e.g. "кг" in Russian). */
export const weightUnit = (u: UnitSystem) => translate(u === 'metric' ? 'common.units.kg' : 'common.units.lb');
export const lengthUnit = (u: UnitSystem) => translate(u === 'metric' ? 'common.units.cm' : 'common.units.in');

/** Canonical kg → number in the user's unit. */
export const toDisplayWeight = (kg: number, u: UnitSystem) => round(u === 'metric' ? kg : kgToLb(kg), 1);
/** Number in the user's unit → canonical kg. */
export const fromDisplayWeight = (value: number, u: UnitSystem) => (u === 'metric' ? value : lbToKg(value));

export const toDisplayLength = (cm: number, u: UnitSystem) => round(u === 'metric' ? cm : cmToIn(cm), 1);
export const fromDisplayLength = (value: number, u: UnitSystem) => (u === 'metric' ? value : inToCm(value));

export function formatWeight(kg: number, u: UnitSystem): string {
  return `${toDisplayWeight(kg, u)} ${weightUnit(u)}`;
}

export function formatLength(cm: number, u: UnitSystem): string {
  return `${toDisplayLength(cm, u)} ${lengthUnit(u)}`;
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
export function formatSignedWeight(kg: number, u: UnitSystem): string {
  const sign = kg > 0 ? '+' : kg < 0 ? '−' : '';
  return `${sign}${toDisplayWeight(Math.abs(kg), u)} ${weightUnit(u)}`;
}

/** Body-fat is stored as a percentage; every other measurement site in cm. */
export const isPercentSite = (site: string) => site === 'body_fat';
export const toDisplayMeasurement = (site: string, value: number, u: UnitSystem) => (isPercentSite(site) ? round(value, 1) : toDisplayLength(value, u));
export const fromDisplayMeasurement = (site: string, value: number, u: UnitSystem) => (isPercentSite(site) ? value : fromDisplayLength(value, u));
export const measurementUnit = (site: string, u: UnitSystem) => (isPercentSite(site) ? '%' : lengthUnit(u));
