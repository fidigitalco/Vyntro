import type { Lang } from '../i18n';
import { GENERIC_FOODS, type GenericFood } from './foods';

/** Lowercase and strip diacritics so "qatiq" finds "qatıq", "tavuk gogsu" finds "tavuk göğsü". */
export function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/ə/g, 'e')
    .replace(/ı/g, 'i')
    .replace(/ё/g, 'е')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim();
}

/** Prefix "g_" marks a database food stored in the user's foods table. */
export const GENERIC_PREFIX = 'g_';
export const genericFoodById = (foodId: string): GenericFood | undefined =>
  foodId.startsWith(GENERIC_PREFIX) ? GENERIC_FOODS.find((g) => g.id === foodId.slice(GENERIC_PREFIX.length)) : undefined;

/** Search the built-in database in any language; best matches (name prefix) first. */
export function searchGenericFoods(query: string, lang: Lang, limit = 25): GenericFood[] {
  const q = normalize(query);
  if (!q) return [];
  const scored: { g: GenericFood; score: number }[] = [];
  for (const g of GENERIC_FOODS) {
    const own = normalize(g.names[lang]);
    const all = [own, ...Object.values(g.names).map(normalize), ...g.aliases.map(normalize)];
    let score = 0;
    // An exact name or alias ("şor") beats a longer word that merely starts the same ("şorbası").
    // The whole name or an alias exactly ("yumurta" → egg) beats a dish that merely contains the word.
    if (all.includes(q)) score = 5;
    else if (all.some((n) => n.split(/[\s(),/-]+/).includes(q))) score = 4;
    else if (own.startsWith(q)) score = 3;
    else if (all.some((n) => n.startsWith(q) || n.split(/[\s(),/-]+/).some((w) => w.startsWith(q)))) score = 2;
    else if (all.some((n) => n.includes(q))) score = 1;
    if (score) scored.push({ g, score });
  }
  return scored
    .sort((a, b) => b.score - a.score || a.g.names[lang].localeCompare(b.g.names[lang]))
    .slice(0, limit)
    .map((x) => x.g);
}
