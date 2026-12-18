import { create } from 'zustand';
import type { Db } from '../db/types';
import type { Units } from '../domain/units';
import { setWeekStart, type WeekStart } from '../lib/dates';
import { settingsRepository } from '../repositories/settingsRepository';

/** App-wide preferences from Profile → Settings. */
export interface Prefs {
  /** Show the RPE (effort 1–10) column while logging sets. Off by default: most people don't use it. */
  showRpe: boolean;
  /** Keep the screen on during a workout. */
  keepAwake: boolean;
  /** Rest time for newly added exercises; null = by exercise type (120 s compound, 60 s isolation). */
  defaultRestSeconds: number | null;
  weekStart: WeekStart;
  /**
   * Display unit per metric (Settings → Units). null = never chosen: follow the
   * profile's Metric/Imperial preset. Read it through useUnits(), not directly.
   */
  units: Partial<Units> | null;
}

export const DEFAULT_PREFS: Prefs = { showRpe: false, keepAwake: true, defaultRestSeconds: null, weekStart: 'mon', units: null };
const KEY = 'prefs';

interface PrefsState extends Prefs {
  load(db: Db): Promise<void>;
  update(db: Db, patch: Partial<Prefs>): Promise<void>;
}

export const usePrefsStore = create<PrefsState>((set, get) => ({
  ...DEFAULT_PREFS,
  async load(db) {
    const saved = await settingsRepository.get<Partial<Prefs>>(db, KEY, {});
    const next = { ...DEFAULT_PREFS, ...saved };
    setWeekStart(next.weekStart);
    set(next);
  },
  async update(db, patch) {
    const { showRpe, keepAwake, defaultRestSeconds, weekStart, units } = { ...get(), ...patch };
    const next: Prefs = { showRpe, keepAwake, defaultRestSeconds, weekStart, units };
    setWeekStart(next.weekStart);
    set(next);
    await settingsRepository.set(db, KEY, next);
  },
}));
