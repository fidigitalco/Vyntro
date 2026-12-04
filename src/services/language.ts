import type { Db } from '../db/types';
import { isLang, useI18n, type Lang } from '../i18n';
import { settingsRepository } from '../repositories/settingsRepository';
import { refreshReminders } from './reminders';

const KEY = 'language';

/** Applies the saved language (if the user chose one); otherwise keeps the device language. */
export async function loadLanguage(db: Db): Promise<void> {
  const saved = await settingsRepository.get<string | null>(db, KEY, null);
  if (isLang(saved)) useI18n.getState().setLang(saved);
}

/** Switches language, remembers it, and re-schedules reminders so their text matches. */
export async function changeLanguage(db: Db, lang: Lang): Promise<void> {
  useI18n.getState().setLang(lang);
  await settingsRepository.set(db, KEY, lang);
  await refreshReminders(db);
}
