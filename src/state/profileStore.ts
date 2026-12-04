import { create } from 'zustand';
import type { Db } from '../db/types';
import type { BodyWeightEntry, Profile } from '../domain/models';
import { bodyWeightRepository } from '../repositories/bodyWeightRepository';
import { profileRepository, type ProfileInput } from '../repositories/profileRepository';
import { localDay } from '../lib/dates';
import { onWeightLogged } from '../services/healthSync';

/**
 * Thin UI cache over the repositories. SQLite stays the source of truth;
 * this store only holds what many screens read (profile + latest weight).
 */
interface ProfileState {
  status: 'idle' | 'loading' | 'ready' | 'error';
  error: string | null;
  profile: Profile | null;
  latestWeight: BodyWeightEntry | null;
  load(db: Db): Promise<void>;
  save(db: Db, input: ProfileInput, currentWeightKg?: number | null): Promise<void>;
  update(db: Db, patch: Partial<ProfileInput>): Promise<void>;
  logWeight(db: Db, weightKg: number, day?: string): Promise<void>;
}

export const useProfileStore = create<ProfileState>((set, get) => ({
  status: 'idle',
  error: null,
  profile: null,
  latestWeight: null,

  async load(db) {
    set({ status: 'loading', error: null });
    try {
      const [profile, latestWeight] = await Promise.all([profileRepository.get(db), bodyWeightRepository.latest(db)]);
      set({ profile, latestWeight, status: 'ready' });
    } catch (e) {
      set({ status: 'error', error: e instanceof Error ? e.message : String(e) });
    }
  },

  async save(db, input, currentWeightKg) {
    await db.withTransactionAsync(async () => {
      await profileRepository.save(db, input);
      if (currentWeightKg) await bodyWeightRepository.upsert(db, localDay(), currentWeightKg);
    });
    if (currentWeightKg) onWeightLogged(db, currentWeightKg);
    await get().load(db);
  },

  async update(db, patch) {
    const profile = await profileRepository.update(db, patch);
    set({ profile });
  },

  async logWeight(db, weightKg, day = localDay()) {
    await bodyWeightRepository.upsert(db, day, weightKg);
    onWeightLogged(db, weightKg);
    set({ latestWeight: await bodyWeightRepository.latest(db) });
  },
}));
