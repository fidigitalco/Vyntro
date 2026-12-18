import type { Nutrients } from '../repositories/foodRepository';
import { AppError } from '../i18n';

/**
 * Open Food Facts: a free, open database of packaged foods (https://world.openfoodfacts.org).
 * Only the scanned barcode is sent; no account or personal data.
 */
const API = 'https://world.openfoodfacts.org/api/v2/product';
const USER_AGENT = 'FitFour/1.0 (iOS; info@fabo-soft.com)';
const LANGS = ['en', 'ru', 'az', 'tr'] as const;
const FIELDS = ['code', 'product_name', ...LANGS.map((l) => `product_name_${l}`), 'brands', 'nutriments', 'serving_quantity'].join(',');

export interface BarcodeProduct {
  barcode: string;
  name: string;
  brand: string | null;
  /** Per 100 g (or 100 ml). */
  per100: Nutrients;
  /** Grams in one serving, when the package says. */
  servingG: number | null;
}

export type BarcodeLookup =
  | { status: 'found'; product: BarcodeProduct }
  /** Known product, but without calories. */
  | { status: 'noNutrition'; name: string | null }
  | { status: 'notFound' };

/** EAN-8, UPC-A, EAN-13 and ITF-14 are all 8–14 digits. */
export const isFoodBarcode = (code: string) => /^\d{8,14}$/.test(code);

const num = (v: unknown): number | null => {
  const n = typeof v === 'string' ? Number(v) : v;
  return typeof n === 'number' && Number.isFinite(n) && n >= 0 ? n : null;
};
const r1 = (n: number) => Math.round(n * 10) / 10;

interface OffProduct {
  product_name?: string;
  brands?: string;
  nutriments?: Record<string, unknown>;
  serving_quantity?: number | string;
  [key: `product_name_${string}`]: string | undefined;
}

/** Turns an Open Food Facts product into our shape; exported for tests. */
export function parseProduct(barcode: string, p: OffProduct, lang: string): BarcodeLookup {
  const name =
    [p[`product_name_${lang}`], p.product_name, ...LANGS.map((l) => p[`product_name_${l}`])].map((x) => x?.trim()).find(Boolean) ?? null;
  const n = p.nutriments ?? {};
  const kj = num(n['energy_100g']);
  const kcal = num(n['energy-kcal_100g']) ?? (kj !== null ? kj / 4.184 : null);
  if (kcal === null) return name ? { status: 'noNutrition', name } : { status: 'notFound' };
  const brand = p.brands?.split(',')[0]?.trim() || null;
  const serving = num(p.serving_quantity);
  return {
    status: 'found',
    product: {
      barcode,
      name: (name ?? barcode).slice(0, 80),
      brand,
      per100: {
        calories: Math.round(kcal),
        proteinG: r1(num(n['proteins_100g']) ?? 0),
        carbsG: r1(num(n['carbohydrates_100g']) ?? 0),
        fatG: r1(num(n['fat_100g']) ?? 0),
      },
      servingG: serving && serving > 0 && serving <= 2000 ? Math.round(serving) : null,
    },
  };
}

export async function lookupBarcode(barcode: string, lang: string): Promise<BarcodeLookup> {
  if (!isFoodBarcode(barcode)) return { status: 'notFound' };
  let res: Response;
  try {
    res = await fetch(`${API}/${barcode}?fields=${FIELDS}`, { headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' } });
  } catch {
    throw new AppError('errors.network');
  }
  if (res.status === 404) return { status: 'notFound' };
  if (!res.ok) throw new AppError('errors.barcodeFailed');
  const body = (await res.json().catch(() => null)) as { status?: number; product?: OffProduct } | null;
  if (!body || body.status !== 1 || !body.product) return { status: 'notFound' };
  return parseProduct(barcode, body.product, lang);
}
