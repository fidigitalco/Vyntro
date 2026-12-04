import type { Db } from '../db/types';
import { planRepository } from '../repositories/planRepository';
import { SETTINGS_KEYS, settingsRepository } from '../repositories/settingsRepository';
import { DEFAULT_REMINDERS, hasPermission, scheduleReminders, type ReminderSettings } from './notifications';

export async function getReminderSettings(db: Db): Promise<ReminderSettings> {
  const s = await settingsRepository.get<ReminderSettings>(db, SETTINGS_KEYS.reminders, DEFAULT_REMINDERS);
  return { ...DEFAULT_REMINDERS, ...s };
}

/**
 * Re-schedules reminders from saved settings and the current plan's
 * training days. Safe to call often (app start, after plan edits).
 */
export async function refreshReminders(db: Db): Promise<void> {
  try {
    const s = await getReminderSettings(db);
    const any = s.workout.enabled || s.weighIn.enabled || s.nutrition.enabled;
    if (any && !(await hasPermission())) return;
    const activeId = await planRepository.getActivePlanId(db);
    const plan = activeId ? await planRepository.get(db, activeId) : null;
    const days = (plan?.days ?? []).filter((d) => d.weekday !== null).map((d) => ({ weekday: d.weekday!, name: d.name }));
    await scheduleReminders(s, days);
  } catch {
    // Notifications unavailable (e.g. simulator restrictions) — the app works without them.
  }
}
