import { create } from 'zustand';
import { cancelRestEnd, scheduleRestEnd } from '../services/notifications';

/**
 * Timestamp-based rest timer: survives re-renders, screen changes and
 * backgrounding because it stores *when* rest ends, not a countdown.
 */
interface RestTimerState {
  endsAt: number | null;
  total: number;
  start(seconds: number): void;
  adjust(deltaSeconds: number): void;
  stop(): void;
}

export const useRestTimer = create<RestTimerState>((set, get) => ({
  endsAt: null,
  total: 0,
  start(seconds) {
    if (seconds <= 0) return;
    set({ endsAt: Date.now() + seconds * 1000, total: seconds });
    scheduleRestEnd(seconds);
  },
  adjust(delta) {
    const { endsAt, total } = get();
    if (!endsAt) return;
    const next = Math.max(Date.now() + 1000, endsAt + delta * 1000);
    set({ endsAt: next, total: Math.max(1, total + delta) });
    scheduleRestEnd((next - Date.now()) / 1000);
  },
  stop() {
    set({ endsAt: null, total: 0 });
    cancelRestEnd();
  },
}));
