import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import * as ImagePicker from 'expo-image-picker';
import type { Db } from '../db/types';
import { normalize } from '../data/foodSearch';
import type { Meal } from '../domain/models';
import { AppError, type Lang } from '../i18n';
import { foodRepository } from '../repositories/foodRepository';
import { usageRepository } from '../repositories/usageRepository';
import { api, ApiError } from './api/client';
import type { FoodScanItem, FoodScanResponse } from './api/types';

/** The server accepts up to 3 MB; a 1024 px JPEG is far below that and plenty for recognising food. */
const MAX_SIDE = 1024;

export type PhotoSource = 'camera' | 'library';

/** Asks for permission, lets the user take or pick a photo, and returns it as a small JPEG in base64. Null if cancelled. */
export async function pickMealPhoto(source: PhotoSource): Promise<string | null> {
  const perm = source === 'camera' ? await ImagePicker.requestCameraPermissionsAsync() : await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!perm.granted) throw new AppError(source === 'camera' ? 'errors.cameraPermission' : 'errors.photosPermission');
  const opts: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 1 };
  const res = source === 'camera' ? await ImagePicker.launchCameraAsync(opts) : await ImagePicker.launchImageLibraryAsync(opts);
  const asset = res.canceled ? null : res.assets?.[0];
  if (!asset) return null;
  const ctx = ImageManipulator.manipulate(asset.uri);
  if (Math.max(asset.width, asset.height) > MAX_SIDE) {
    ctx.resize(asset.width >= asset.height ? { width: MAX_SIDE } : { height: MAX_SIDE });
  }
  const image = await ctx.renderAsync();
  const saved = await image.saveAsync({ format: SaveFormat.JPEG, compress: 0.7, base64: true });
  if (!saved.base64) throw new AppError('errors.aiFailed');
  return saved.base64;
}

function aiError(e: unknown): AppError {
  if (e instanceof AppError) return e;
  if (e instanceof ApiError) {
    if (e.status === 401) return new AppError('errors.aiSignIn');
    if (e.status === 429) return new AppError('errors.aiLimit');
    if (e.status === 0) return new AppError('errors.accountsUnavailable');
    return new AppError('errors.aiFailed');
  }
  // fetch() throws a TypeError when offline; an abort means the request timed out.
  if (e instanceof TypeError) return new AppError('errors.network');
  return new AppError('errors.aiFailed');
}

async function run(db: Db, call: () => Promise<FoodScanResponse>): Promise<FoodScanResponse> {
  try {
    const res = await call();
    await usageRepository.record(db, 'foodScan').catch(() => 0);
    return res;
  } catch (e) {
    throw aiError(e);
  }
}

export const foodAi = {
  scanPhoto: (db: Db, imageBase64: string, lang: Lang) => run(db, () => api.foodScan({ imageBase64, lang })),
  estimateText: (db: Db, text: string, lang: Lang) => run(db, () => api.foodEstimate({ text: text.trim().slice(0, 200), lang })),
};

/** An AI item the user can still edit before it is saved. */
export interface AiFoodDraft extends FoodScanItem {
  key: string;
  selected: boolean;
  /** The amount the user wants to log; nutrition scales from the AI estimate. */
  amountG: number;
}

export function toDrafts(items: FoodScanItem[]): AiFoodDraft[] {
  return items.map((it, i) => ({ ...it, key: `${i}-${it.name}`, selected: true, amountG: it.grams > 0 ? it.grams : 100 }));
}

/** Nutrition per 100 g from an AI estimate for `grams` grams. */
export function per100(it: FoodScanItem) {
  const g = it.grams > 0 ? it.grams : 100;
  const k = 100 / g;
  const r = (n: number) => Math.round(n * k * 10) / 10;
  return { calories: Math.round(it.calories * k), proteinG: r(it.proteinG), carbsG: r(it.carbsG), fatG: r(it.fatG) };
}

/** Nutrition for the amount the user chose. */
export function scaled(d: AiFoodDraft) {
  const p = per100(d);
  const f = d.amountG / 100;
  return { calories: p.calories * f, proteinG: p.proteinG * f };
}

/**
 * Saves each selected item to "My foods" (per 100 g, so it can be found and
 * reused next time; an existing food with the same name is reused) and logs
 * the chosen amount in the diary.
 */
export async function addDraftsToDiary(db: Db, drafts: AiFoodDraft[], day: string, meal: Meal): Promise<number> {
  let added = 0;
  for (const d of drafts) {
    if (!d.selected || d.amountG <= 0) continue;
    const name = d.name.trim().slice(0, 80) || 'Food';
    const nutrients = per100(d);
    const existing = (await foodRepository.searchFoods(db, name)).find(
      (f) => normalize(f.name) === normalize(name) && f.servingUnit === 'g' && f.servingSize === 100,
    );
    const food =
      existing ??
      (await foodRepository.createFood(db, { name, servingSize: 100, servingUnit: 'g', ...nutrients }));
    await foodRepository.addEntry(db, { day, meal, foodId: food.id, name: food.name, servings: d.amountG / 100, perServing: food });
    added++;
  }
  return added;
}
