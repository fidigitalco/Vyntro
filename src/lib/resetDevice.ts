import type { Db } from '../db/types';
import { photoRepository } from '../repositories/photoRepository';
import { deleteAllData } from '../services/backupCore';
import { authService } from '../services/auth/authService';
import { cancelRestEnd } from '../services/notifications';
import { ACCOUNT_OWNER_KEY, INTRO_SEEN_KEY, useAuthStore } from '../state/authStore';
import { settingsRepository } from '../repositories/settingsRepository';
import { useProfileStore } from '../state/profileStore';

/** Removes every Vyntro record and photo from this device (keeps the session). */
export async function clearDeviceData(db: Db): Promise<void> {
  // Keep which account owns this device (and the tour flag) across a wipe.
  const owner = await settingsRepository.get<string | null>(db, ACCOUNT_OWNER_KEY, null);
  await deleteAllData(db);
  if (owner) await settingsRepository.set(db, ACCOUNT_OWNER_KEY, owner);
  await settingsRepository.set(db, INTRO_SEEN_KEY, true);
  photoRepository.deleteAllFiles();
  await cancelRestEnd().catch(() => {});
  await useProfileStore.getState().load(db);
}

/** Deletes all local data (including the device owner), then signs out and shows the intro again. */
export async function resetDevice(db: Db): Promise<void> {
  await clearDeviceData(db);
  await settingsRepository.set(db, ACCOUNT_OWNER_KEY, null);
  await settingsRepository.set(db, INTRO_SEEN_KEY, false);
  useAuthStore.setState({ introSeen: false });
  await authService.signOut().catch(() => {});
}
