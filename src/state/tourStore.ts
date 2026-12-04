import { create } from 'zustand';
import type { Db } from '../db/types';
import { settingsRepository } from '../repositories/settingsRepository';

const SEEN_KEY = 'tour_seen';

export type TourTab = 'today' | 'train' | 'progress' | 'nutrition' | 'profile';

export interface TourStep {
  /** Translation keys under tour.steps.<id>. */
  id: 'welcome' | 'insights' | 'train' | 'workout' | 'progress' | 'nutrition' | 'profile' | 'done';
  tab: TourTab;
  icon: 'sparkles' | 'bulb-outline' | 'barbell-outline' | 'timer-outline' | 'stats-chart-outline' | 'nutrition-outline' | 'person-circle-outline' | 'checkmark-circle';
}

/** The guided tour: each step opens the tab it explains. */
export const TOUR_STEPS: TourStep[] = [
  { id: 'welcome', tab: 'today', icon: 'sparkles' },
  { id: 'insights', tab: 'today', icon: 'bulb-outline' },
  { id: 'train', tab: 'train', icon: 'barbell-outline' },
  { id: 'workout', tab: 'train', icon: 'timer-outline' },
  { id: 'progress', tab: 'progress', icon: 'stats-chart-outline' },
  { id: 'nutrition', tab: 'nutrition', icon: 'nutrition-outline' },
  { id: 'profile', tab: 'profile', icon: 'person-circle-outline' },
  { id: 'done', tab: 'today', icon: 'checkmark-circle' },
];

interface TourState {
  active: boolean;
  step: number;
  start(): void;
  next(db: Db): void;
  prev(): void;
  finish(db: Db): void;
  /** Starts the tour once for new users (after onboarding). */
  startIfFirstTime(db: Db): Promise<void>;
}

export const useTourStore = create<TourState>((set, get) => ({
  active: false,
  step: 0,
  start: () => set({ active: true, step: 0 }),
  next: (db) => {
    const { step } = get();
    if (step >= TOUR_STEPS.length - 1) get().finish(db);
    else set({ step: step + 1 });
  },
  prev: () => set({ step: Math.max(0, get().step - 1) }),
  finish: (db) => {
    set({ active: false, step: 0 });
    settingsRepository.set(db, SEEN_KEY, true).catch(() => {});
  },
  async startIfFirstTime(db) {
    if (get().active) return;
    const seen = await settingsRepository.get(db, SEEN_KEY, false);
    if (!seen) set({ active: true, step: 0 });
  },
}));
