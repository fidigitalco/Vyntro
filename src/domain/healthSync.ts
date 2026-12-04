import { localDay } from '../lib/dates';

/** A body-mass sample read from a health platform, already in kg. */
export interface HealthWeightSample {
  date: Date;
  kg: number;
  /** True when this sample was written by Vyntro itself. */
  fromThisApp: boolean;
}

/**
 * Reduce health samples to at most one weight per local day (the latest
 * reading of that day), ignoring Vyntro's own samples and implausible values.
 */
export function weightsByDay(samples: HealthWeightSample[], min = 25, max = 350): { day: string; kg: number }[] {
  const latest = new Map<string, HealthWeightSample>();
  for (const s of samples) {
    if (s.fromThisApp || !(s.kg >= min && s.kg <= max)) continue;
    const day = localDay(s.date);
    const prev = latest.get(day);
    if (!prev || s.date.getTime() > prev.date.getTime()) latest.set(day, s);
  }
  return [...latest.entries()]
    .map(([day, s]) => ({ day, kg: Math.round(s.kg * 100) / 100 }))
    .sort((a, b) => a.day.localeCompare(b.day));
}

export interface HealthSettings {
  enabled: boolean;
  writeWorkouts: boolean;
  writeWeight: boolean;
  readWeight: boolean;
  /** ISO time of the last successful weight import. */
  lastImportAt: string | null;
}

export const DEFAULT_HEALTH_SETTINGS: HealthSettings = {
  enabled: false,
  writeWorkouts: true,
  writeWeight: true,
  readWeight: true,
  lastImportAt: null,
};
