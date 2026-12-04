import type { Tier } from '../domain/pro';
import { AppError, type TKey } from '../i18n';
import Constants from 'expo-constants';
import { Linking, Platform } from 'react-native';

/**
 * Purchases behind a small interface so the core app never depends on a
 * billing SDK. The RevenueCat implementation is used only when:
 *  - the native module is present (dev/production build, not Expo Go), and
 *  - an API key is configured via EXPO_PUBLIC_REVENUECAT_IOS_KEY /
 *    EXPO_PUBLIC_REVENUECAT_ANDROID_KEY.
 * Otherwise purchases report as unavailable. We never simulate success.
 */

export const PRO_ENTITLEMENT = 'pro';

export type PackageKind = 'monthly' | 'yearly' | 'lifetime' | 'other';

export interface ProPackage {
  id: string;
  kind: PackageKind;
  title: string;
  /** Localized price string from the store, e.g. "$4.99". */
  priceString: string;
}

export type PurchaseOutcome = { status: 'purchased'; tier: Tier } | { status: 'cancelled' } | { status: 'not_entitled' };

export interface PurchasesService {
  readonly available: boolean;
  /** Why purchases are unavailable (translation key), for an honest message in the UI. */
  readonly unavailableReason: TKey | null;
  init(): Promise<void>;
  /** Verified store tier: free, a Pro subscription, or Lifetime. */
  tier(): Promise<Tier>;
  getPackages(): Promise<ProPackage[]>;
  purchase(packageId: string): Promise<PurchaseOutcome>;
  restore(): Promise<Tier>;
  /** Opens the store's offer-code redemption (iOS sheet / Google Play redeem page). */
  redeemCode(): Promise<void>;
  onChange(cb: (tier: Tier) => void): () => void;
  /**
   * Ties purchases to the signed-in account (RevenueCat app user id = account id),
   * so the server can look up the tier for AI quotas. null after sign-out.
   */
  identify(userId: string | null): Promise<void>;
}

class UnavailablePurchases implements PurchasesService {
  readonly available = false;
  constructor(readonly unavailableReason: TKey) {}
  async init() {}
  async tier(): Promise<Tier> {
    return 'free';
  }
  async getPackages() {
    return [];
  }
  async purchase(): Promise<PurchaseOutcome> {
    throw new AppError(this.unavailableReason);
  }
  async restore(): Promise<Tier> {
    throw new AppError(this.unavailableReason);
  }
  async redeemCode(): Promise<void> {
    throw new AppError(this.unavailableReason);
  }
  onChange() {
    return () => {};
  }
  async identify() {}
}

class RevenueCatPurchases implements PurchasesService {
  readonly available = true;
  readonly unavailableReason = null;
  private listeners = new Set<(tier: Tier) => void>();
  private packages = new Map<string, any>();
  private markConfigured: () => void = () => {};
  private configured = new Promise<void>((resolve) => (this.markConfigured = resolve));
  private userId: string | null = null;

  constructor(
    private readonly sdk: any,
    private readonly apiKey: string,
  ) {}

  /** A Pro entitlement without an expiration date is a lifetime (non-renewing) purchase. */
  private tierOf(info: any): Tier {
    const ent = info?.entitlements?.active?.[PRO_ENTITLEMENT];
    if (!ent) return 'free';
    return ent.expirationDate ? 'pro' : 'lifetime';
  }

  async init() {
    this.sdk.configure({ apiKey: this.apiKey });
    this.markConfigured();
    this.sdk.addCustomerInfoUpdateListener((info: any) => {
      const tier = this.tierOf(info);
      this.listeners.forEach((l) => l(tier));
    });
  }

  async tier() {
    return this.tierOf(await this.sdk.getCustomerInfo());
  }

  async getPackages(): Promise<ProPackage[]> {
    const offerings = await this.sdk.getOfferings();
    const pkgs: any[] = offerings?.current?.availablePackages ?? [];
    this.packages = new Map(pkgs.map((p) => [p.identifier, p]));
    const kindOf = (t: string): PackageKind =>
      t === 'MONTHLY' ? 'monthly' : t === 'ANNUAL' ? 'yearly' : t === 'LIFETIME' ? 'lifetime' : 'other';
    return pkgs.map((p) => ({
      id: p.identifier,
      kind: kindOf(p.packageType),
      title: p.product?.title ?? p.identifier,
      priceString: p.product?.priceString ?? '',
    }));
  }

  async purchase(packageId: string): Promise<PurchaseOutcome> {
    const pkg = this.packages.get(packageId);
    if (!pkg) throw new AppError('errors.purchaseOptionGone');
    try {
      const { customerInfo } = await this.sdk.purchasePackage(pkg);
      // Only the store's verified entitlement counts as success.
      const tier = this.tierOf(customerInfo);
      return tier !== 'free' ? { status: 'purchased', tier } : { status: 'not_entitled' };
    } catch (e: any) {
      if (e?.userCancelled) return { status: 'cancelled' };
      throw e;
    }
  }

  async restore() {
    return this.tierOf(await this.sdk.restorePurchases());
  }

  async redeemCode() {
    if (Platform.OS === 'ios') await this.sdk.presentCodeRedemptionSheet();
    else await Linking.openURL('https://play.google.com/redeem');
  }

  onChange(cb: (tier: Tier) => void) {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  async identify(userId: string | null) {
    await this.configured;
    if (userId === this.userId) return;
    const previous = this.userId;
    this.userId = userId;
    try {
      // logIn moves purchases made before signing in to the account.
      if (userId) await this.sdk.logIn(userId);
      else if (previous) await this.sdk.logOut();
    } catch {
      this.userId = previous;
    }
  }
}

function createPurchases(): PurchasesService {
  if (Constants.executionEnvironment === 'storeClient') {
    return new UnavailablePurchases('errors.purchasesExpoGo');
  }
  const apiKey = Platform.select({
    ios: process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY,
    android: process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY,
  });
  if (!apiKey) return new UnavailablePurchases('errors.purchasesNotConfigured');
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- optional native module
    const sdk = require('react-native-purchases').default;
    if (!sdk?.configure) throw new Error('missing');
    return new RevenueCatPurchases(sdk, apiKey);
  } catch {
    return new UnavailablePurchases('errors.purchasesUnavailable');
  }
}

export const purchases: PurchasesService = createPurchases();
