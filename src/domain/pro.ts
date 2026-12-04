/**
 * Package limits. Workout logging, the exercise library and calorie/macro
 * tracking are never limited, so the free version is useful every day.
 * Nothing is ever deleted by a limit: data over a limit stays on the device
 * and shows again with Pro.
 *
 * Lifetime gets its own monthly AI quota on purpose: a one-time payment must
 * not buy unlimited, ongoing AI cost.
 */
export type Tier = 'free' | 'pro' | 'lifetime';

export interface TierLimits {
  /** Workout plans (programs) the user can have. */
  plans: number;
  /** Days of workout history shown; null = all. */
  historyDays: number | null;
  /** Days with body measurements that can be logged. */
  measurementDays: number;
  progressPhotos: number;
  aiCoachPerMonth: number;
  foodScansPerMonth: number;
  /** Advanced statistics and the detailed weekly report. */
  advancedStats: boolean;
}

const UNLIMITED = Number.POSITIVE_INFINITY;

export const TIER_LIMITS: Record<Tier, TierLimits> = {
  free: { plans: 1, historyDays: 30, measurementDays: 3, progressPhotos: 5, aiCoachPerMonth: 5, foodScansPerMonth: 5, advancedStats: false },
  pro: { plans: UNLIMITED, historyDays: null, measurementDays: UNLIMITED, progressPhotos: 200, aiCoachPerMonth: 100, foodScansPerMonth: 100, advancedStats: true },
  lifetime: { plans: UNLIMITED, historyDays: null, measurementDays: UNLIMITED, progressPhotos: 100, aiCoachPerMonth: 20, foodScansPerMonth: 20, advancedStats: true },
};

export const limitsFor = (tier: Tier): TierLimits => TIER_LIMITS[tier];

/** Free-version plan limit (kept as a constant for copy and older call sites). */
export const FREE_PLAN_LIMIT = TIER_LIMITS.free.plans;

/** True when one more item fits under the limit. */
export const canAdd = (count: number, limit: number) => count < limit;

/** Items left before the limit (never negative). */
export const remaining = (used: number, limit: number) => Math.max(0, limit - used);

/** Monthly AI quotas reset on the first day of each calendar month (local time). */
export const usageMonth = (d: Date = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;

/** Chart ranges available without Pro. */
export const FREE_CHART_RANGES = ['7d', '30d'] as const;
export const ALL_CHART_RANGES = ['7d', '30d', '90d', 'all'] as const;
export type ChartRange = (typeof ALL_CHART_RANGES)[number];

export const RANGE_DAYS: Record<ChartRange, number | null> = { '7d': 7, '30d': 30, '90d': 90, all: null };
export type ProFeature = 'plans' | 'history' | 'ai' | 'photos' | 'measurements' | 'stats' | 'templates' | 'compare' | 'csv';
/** Order of features on the paywall; text lives in translations under pro.features.<id>. */
// CSV export is free: people should always be able to take their own data with them.
export const PRO_FEATURES: ProFeature[] = ['plans', 'history', 'ai', 'photos', 'measurements', 'stats', 'templates', 'compare'];

export type PlanKind = 'monthly' | 'yearly' | 'lifetime';

/**
 * List prices (USD) from the product plan. Shown only when the store can't
 * provide localized prices (e.g. Expo Go / offline); the store always shows the
 * exact local price before the user confirms. Keep in sync with App Store Connect / Play Console.
 */
export const PRO_LIST_PRICES_USD: Record<PlanKind, number> = { monthly: 2.99, yearly: 19.99, lifetime: 49.99 };
export const PLAN_ORDER: PlanKind[] = ['monthly', 'yearly', 'lifetime'];

/** Yearly price per month and saving vs paying monthly for 12 months. */
export function yearlyValue(monthly: number, yearly: number): { perMonth: number; savePct: number } {
  return { perMonth: Math.floor((yearly / 12) * 100) / 100, savePct: Math.round((1 - yearly / (monthly * 12)) * 100) };
}
