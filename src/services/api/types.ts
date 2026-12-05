/**
 * Contracts for the optional Vyntro backend. The app works fully offline;
 * these endpoints only add AI, referral and shop features once a server is
 * configured (EXPO_PUBLIC_API_URL). See docs/BACKEND.md for the server side.
 *
 * Privacy rule: only send the minimum needed for the feature, never the full
 * database, and only after the user explicitly uses the feature.
 */

export type ApiLang = import('../../i18n').Lang;

// ---------- AI food scan ----------
export interface FoodScanRequest {
  /** JPEG, base64 (no data: prefix), max ~1024 px on the long side. */
  imageBase64: string;
  lang: ApiLang;
}
export interface FoodScanItem {
  name: string;
  /** Estimated portion in grams. */
  grams: number;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  /** 0–1 model confidence; the UI always asks the user to confirm. */
  confidence: number;
}
export interface FoodScanResponse {
  items: FoodScanItem[];
  /** Scans left this month (photo and typed estimates share one quota). */
  remaining?: number;
}
export interface FoodEstimateRequest {
  /** A typed food, optionally with an amount ("şor", "2 eggs"). */
  text: string;
  lang: ApiLang;
}

// ---------- AI coach ----------
/** A compact, anonymous summary built on-device — never raw history. */
export interface CoachSummary {
  goal: string;
  experience: string;
  daysPerWeek: number;
  workoutsLast4Weeks: number;
  weeklySetsByMuscle: Record<string, number>;
  avgProteinG: number | null;
  proteinTargetG: number | null;
  weightChange30dKg: number | null;
  /** Up to 5 lifts: name + estimated-1RM change in % over ~4 weeks. */
  strengthTrends: { exercise: string; pct: number }[];
  /** Rule-based insights already shown in the app (keys), for context. */
  insightKeys: string[];
  /** Today's logged intake vs. the user's own targets (optional for older clients). */
  today?: {
    calories: number;
    proteinG: number;
    carbsG: number;
    fatG: number;
    waterMl: number;
    targets: { calories: number | null; proteinG: number | null; carbsG: number | null; fatG: number | null };
  };
  /** Basic body data the user entered — never name or exact birth date. */
  body?: {
    age: number | null;
    sex: 'male' | 'female' | null;
    heightCm: number | null;
    weightKg: number | null;
    targetWeightKg: number | null;
  };
}
export interface CoachRequest {
  summary: CoachSummary;
  question: string;
  lang: ApiLang;
}
export interface CoachResponse {
  answer: string;
  /** Short, actionable suggestions; must not contain medical advice. */
  suggestions: string[];
}

// ---------- Referrals ----------
export interface ReferralCodeResponse {
  code: string;
  /** Shareable link, e.g. https://vyntro.app/r/ABC123 */
  url: string;
}
export interface RedeemReferralResponse {
  ok: boolean;
  /** Store offer code granting the discount, redeemed via the store sheet. */
  offerCode?: string;
  messageKey?: 'invalid' | 'alreadyUsed' | 'ownCode';
}

// ---------- Shop (affiliate catalog) ----------
export type ShopCategory = 'home_equipment' | 'gym_accessories' | 'supplements' | 'apparel';
export interface ShopProduct {
  id: string;
  category: ShopCategory;
  title: string;
  description: string;
  imageUrl: string | null;
  /** Display price string from the partner, e.g. "34,90 ₼". */
  price: string | null;
  partner: string;
  /** Affiliate URL; the app labels these links as affiliate links. */
  url: string;
  /** Optional targeting: show to users with this equipment / goal. */
  equipment?: string[];
  goals?: string[];
}
export interface ShopCatalogResponse {
  products: ShopProduct[];
  /** ISO timestamp; the app caches the catalog. */
  updatedAt: string;
}
