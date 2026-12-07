import type { Db } from '../db/types';
import { DEFAULT_HEALTH_SETTINGS, HEALTH_ACTIVITY, weightsByDay, workoutActivity, type HealthActivity, type HealthSettings } from '../domain/healthSync';
import { bodyWeightRepository } from '../repositories/bodyWeightRepository';
import { settingsRepository } from '../repositories/settingsRepository';
import { health } from './health';

const KEY = 'health_sync';

export async function getHealthSettings(db: Db): Promise<HealthSettings> {
  return { ...DEFAULT_HEALTH_SETTINGS, ...(await settingsRepository.get<Partial<HealthSettings>>(db, KEY, {})) };
}

export async function setHealthSettings(db: Db, s: HealthSettings): Promise<void> {
  await settingsRepository.set(db, KEY, s);
}

/** Never let a health-platform problem break logging — sync is best effort. */
async function safely(fn: () => Promise<void>) {
  try {
    await fn();
  } catch {
    // ignored: permission revoked, platform unavailable, etc.
  }
}

export const healthActivity = workoutActivity;

export async function onWorkoutCompleted(db: Db, startedAt: string, endedAt: string | null, activity: HealthActivity = 'strength') {
  if (!health.available) return;
  const s = await getHealthSettings(db);
  if (!s.enabled || !s.writeWorkouts || !endedAt) return;
  await safely(() => health.saveWorkout(new Date(startedAt), new Date(endedAt), HEALTH_ACTIVITY[activity]));
}

/** Called only for weights the user typed into Vyntro (never for imported ones). */
export async function onWeightLogged(db: Db, kg: number) {
  if (!health.available) return;
  const s = await getHealthSettings(db);
  if (!s.enabled || !s.writeWeight) return;
  await safely(() => health.saveBodyWeight(kg, new Date()));
}

/**
 * Imports body weight from the health platform (one entry per day).
 * Returns the number of days imported. Days already logged in Vyntro are kept.
 */
export async function importWeights(db: Db, opts: { full?: boolean } = {}): Promise<number> {
  if (!health.available) return 0;
  const s = await getHealthSettings(db);
  if (!s.enabled || !s.readWeight) return 0;
  const since = !opts.full && s.lastImportAt ? new Date(Date.parse(s.lastImportAt) - 2 * 86400000) : new Date(Date.now() - 365 * 86400000);
  const samples = await health.readBodyWeights(since);
  const existing = new Set((await bodyWeightRepository.list(db)).map((e) => e.measuredOn));
  let imported = 0;
  for (const { day, kg } of weightsByDay(samples)) {
    if (existing.has(day)) continue;
    await bodyWeightRepository.upsert(db, day, kg);
    imported++;
  }
  await setHealthSettings(db, { ...s, lastImportAt: new Date().toISOString() });
  return imported;
}
