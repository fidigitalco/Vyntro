import Constants from 'expo-constants';
import { Platform } from 'react-native';
import { getAccessToken } from '../auth/session';
import { API_URL } from './config';
import type {
  CoachRequest,
  CoachResponse,
  FoodEstimateRequest,
  FoodScanRequest,
  FoodScanResponse,
  RedeemReferralResponse,
  ReferralCodeResponse,
  ShopCatalogResponse,
  ApiLang,
} from './types';

/**
 * Optional backend client. When EXPO_PUBLIC_API_URL is not set the API is
 * "unavailable" and every feature that depends on it stays hidden — the app
 * never shows buttons that can't work.
 */
export interface ApiService {
  readonly available: boolean;
  foodScan(req: FoodScanRequest): Promise<FoodScanResponse>;
  foodEstimate(req: FoodEstimateRequest): Promise<FoodScanResponse>;
  coach(req: CoachRequest): Promise<CoachResponse>;
  referralCode(installId: string): Promise<ReferralCodeResponse>;
  redeemReferral(installId: string, code: string): Promise<RedeemReferralResponse>;
  shopCatalog(params: { lang: ApiLang; region: string | null }): Promise<ShopCatalogResponse>;
}

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

const notConfigured = () => Promise.reject(new ApiError(0, 'API not configured'));

const unavailable: ApiService = {
  available: false,
  foodScan: notConfigured,
  foodEstimate: notConfigured,
  coach: notConfigured,
  referralCode: notConfigured,
  redeemReferral: notConfigured,
  shopCatalog: notConfigured,
};

function httpApi(baseUrl: string): ApiService {
  const appVersion = Constants.expoConfig?.version ?? '0';

  async function call<T>(path: string, init: { method: 'GET' | 'POST'; body?: unknown; timeoutMs?: number }): Promise<T> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), init.timeoutMs ?? 20000);
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json', 'X-App-Version': appVersion, 'X-Platform': Platform.OS };
      // AI features need the signed-in account: the server counts monthly quotas per account.
      const token = await getAccessToken().catch(() => null);
      if (token) headers.Authorization = `Bearer ${token}`;
      const res = await fetch(`${baseUrl}${path}`, {
        method: init.method,
        headers,
        body: init.body === undefined ? undefined : JSON.stringify(init.body),
        signal: controller.signal,
      });
      if (!res.ok) throw new ApiError(res.status, `HTTP ${res.status}`);
      return (await res.json()) as T;
    } finally {
      clearTimeout(timer);
    }
  }

  return {
    available: true,
    foodScan: (req) => call('/v1/ai/food-scan', { method: 'POST', body: req, timeoutMs: 45000 }),
    foodEstimate: (req) => call('/v1/ai/food-estimate', { method: 'POST', body: req, timeoutMs: 45000 }),
    coach: (req) => call('/v1/ai/coach', { method: 'POST', body: req, timeoutMs: 45000 }),
    referralCode: (installId) => call('/v1/referrals/code', { method: 'POST', body: { installId } }),
    redeemReferral: (installId, code) => call('/v1/referrals/redeem', { method: 'POST', body: { installId, code } }),
    shopCatalog: ({ lang, region }) =>
      call(`/v1/shop/catalog?lang=${lang}${region ? `&region=${encodeURIComponent(region)}` : ''}`, { method: 'GET' }),
  };
}

function createApi(): ApiService {
  return API_URL ? httpApi(API_URL) : unavailable;
}

export const api: ApiService = createApi();
