import { useMemo } from 'react';
import type { Db } from '../db/types';
import type { UnitSystem } from '../domain/models';
import { presetOf, resolveUnits, UNIT_PRESETS, type Units } from '../domain/units';
import { usePrefsStore } from './prefsStore';
import { useProfileStore } from './profileStore';

/** The display unit for every metric (weight, length, distance, water, energy). */
export function useUnits(): Units {
  const saved = usePrefsStore((s) => s.units);
  const system = useProfileStore((s) => s.profile?.unitSystem ?? 'metric');
  return useMemo(() => resolveUnits(saved, system), [saved, system]);
}

/** Same as useUnits(), outside React. */
export function currentUnits(): Units {
  return resolveUnits(usePrefsStore.getState().units, useProfileStore.getState().profile?.unitSystem ?? 'metric');
}

/** Choose a preset: sets the profile's Metric/Imperial and every per-metric unit. */
export async function applyUnitPreset(db: Db, system: UnitSystem): Promise<void> {
  const profile = useProfileStore.getState();
  if (profile.profile && profile.profile.unitSystem !== system) await profile.update(db, { unitSystem: system });
  await usePrefsStore.getState().update(db, { units: { ...UNIT_PRESETS[system] } });
}

/** Change one metric. If the result matches a preset exactly, the profile's preset follows. */
export async function setUnit<K extends keyof Units>(db: Db, metric: K, value: Units[K]): Promise<void> {
  const next: Units = { ...currentUnits(), [metric]: value };
  await usePrefsStore.getState().update(db, { units: next });
  const preset = presetOf(next);
  const profile = useProfileStore.getState();
  if (preset && profile.profile && profile.profile.unitSystem !== preset) await profile.update(db, { unitSystem: preset });
}
