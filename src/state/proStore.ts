import { create } from 'zustand';
import { analytics } from '../services/analytics';
import type { Db } from '../db/types';
import { limitsFor, type Tier, type TierLimits } from '../domain/pro';
import { SETTINGS_KEYS, settingsRepository } from '../repositories/settingsRepository';
import { purchases, type ProPackage, type PurchaseOutcome } from '../services/purchases';

interface ProState {
  /** Verified store tier. */
  storeTier: Tier;
  /** True when the store verified any paid tier (subscription or lifetime). */
  storePro: boolean;
  /** Developer-only override (only honoured in __DEV__ builds) for testing gated UI. */
  devOverride: boolean;
  /** Effective tier (store tier, or Pro through the developer switch). */
  tier: Tier;
  isPro: boolean;
  limits: TierLimits;
  packages: ProPackage[];
  loading: boolean;
  error: string | null;
  init(db: Db): Promise<void>;
  loadPackages(): Promise<void>;
  purchase(packageId: string): Promise<PurchaseOutcome>;
  /** Restores purchases; true when a paid tier is active afterwards. */
  restore(): Promise<boolean>;
  setDevOverride(db: Db, on: boolean): Promise<void>;
}

function derive(storeTier: Tier, devOverride: boolean) {
  const tier: Tier = storeTier !== 'free' ? storeTier : __DEV__ && devOverride ? 'pro' : 'free';
  return { storeTier, storePro: storeTier !== 'free', devOverride, tier, isPro: tier !== 'free', limits: limitsFor(tier) };
}

let initialized = false;

export const useProStore = create<ProState>((set, get) => ({
  ...derive('free', false),
  packages: [],
  loading: false,
  error: null,

  async init(db) {
    const devOverride = __DEV__ ? await settingsRepository.get(db, SETTINGS_KEYS.devProOverride, false) : false;
    set(derive(get().storeTier, devOverride));
    if (initialized || !purchases.available) return;
    initialized = true;
    try {
      await purchases.init();
      purchases.onChange((tier) => set(derive(tier, get().devOverride)));
      set(derive(await purchases.tier(), get().devOverride));
    } catch (e) {
      // Offline or store hiccup: keep the app fully usable, just without Pro changes.
      set({ error: e instanceof Error ? e.message : String(e) });
    }
  },

  async loadPackages() {
    if (!purchases.available) return;
    set({ loading: true, error: null });
    try {
      set({ packages: await purchases.getPackages() });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : String(e) });
    } finally {
      set({ loading: false });
    }
  },

  async purchase(packageId) {
    const outcome = await purchases.purchase(packageId);
    if (outcome.status === 'purchased') {
      set(derive(outcome.tier, get().devOverride));
      analytics.track('purchase', { tier: outcome.tier, package: packageId });
    }
    return outcome;
  },

  async restore() {
    const tier = await purchases.restore();
    set(derive(tier, get().devOverride));
    return tier !== 'free';
  },

  async setDevOverride(db, on) {
    if (!__DEV__) return;
    await settingsRepository.set(db, SETTINGS_KEYS.devProOverride, on);
    set(derive(get().storeTier, on));
  },
}));
