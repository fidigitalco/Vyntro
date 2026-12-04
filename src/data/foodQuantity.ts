/**
 * Reads an amount typed with a food, fully offline: "3 yumurta", "üç yumurta",
 * "yumurta 3", "200 q toyuq", "2 dilim çörək", "1,5 stəkan süd", "3 яйца", "2 adet yumurta".
 * The rest of the text is the food name to search for.
 */
import type { GenericFood, PortionKey } from './foods';

export interface FoodQuantity {
  /** The food name without the amount. */
  name: string;
  /** How many portions (pieces, slices, glasses…); null when not given. */
  count: number | null;
  /** The portion the count refers to; null = the food's usual portion. */
  portion: PortionKey | null;
  /** An amount in grams (or ml), when typed as such. */
  grams: number | null;
}

const NUMBER_WORDS: Record<string, number> = {
  // en
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, half: 0.5,
  // az / tr
  bir: 1, iki: 2, 'üç': 3, uc: 3, 'dörd': 4, dord: 4, 'dört': 4, dort: 4, 'beş': 5, bes: 5, 'altı': 6, alti: 6,
  yeddi: 7, yedi: 7, 'səkkiz': 8, sekkiz: 8, sekiz: 8, doqquz: 9, dokuz: 9, on: 10, 'yarım': 0.5, yarim: 0.5,
  // ru
  'один': 1, 'одна': 1, 'одно': 1, 'два': 2, 'две': 2, 'три': 3, 'четыре': 4, 'пять': 5, 'шесть': 6, 'семь': 7,
  'восемь': 8, 'девять': 9, 'десять': 10, 'половина': 0.5,
};

/** Grams per unit for weight / volume words. */
const MASS_UNITS: Record<string, number> = {
  g: 1, gr: 1, gram: 1, grams: 1, qram: 1, q: 1, gramm: 1, 'г': 1, 'гр': 1, 'грамм': 1, 'грамма': 1, 'граммов': 1,
  kg: 1000, kq: 1000, kilo: 1000, 'кг': 1000,
  ml: 1, 'мл': 1, l: 1000, lt: 1000, litr: 1000, litre: 1000, liter: 1000, 'л': 1000,
};

const PORTION_UNITS: Record<string, PortionKey> = {};
const addUnits = (key: PortionKey, words: string[]) => words.forEach((w) => (PORTION_UNITS[w] = key));
addUnits('piece', ['ədəd', 'eded', 'dənə', 'dene', 'adet', 'tane', 'pcs', 'pc', 'piece', 'pieces', 'x', 'шт', 'штук', 'штуки', 'штука']);
addUnits('slice', ['dilim', 'tikə', 'tike', 'slice', 'slices', 'ломтик', 'ломтика', 'ломтиков', 'кусок', 'куска', 'кусков']);
addUnits('glass', ['stəkan', 'stekan', 'bardak', 'glass', 'glasses', 'стакан', 'стакана', 'стаканов']);
addUnits('cup', ['fincan', 'finčan', 'cup', 'cups', 'чашка', 'чашки', 'чашек']);
addUnits('bowl', ['kasa', 'bowl', 'bowls', 'миска', 'миски']);
addUnits('plate', ['boşqab', 'bosqab', 'tabak', 'plate', 'plates', 'тарелка', 'тарелки', 'тарелок']);
addUnits('tbsp', ['qaşıq', 'qasiq', 'kaşık', 'kasik', 'tbsp', 'spoon', 'spoons', 'ложка', 'ложки', 'ложек']);
addUnits('tsp', ['tsp', 'teaspoon', 'teaspoons']);
addUnits('handful', ['ovuc', 'avuç', 'avuc', 'handful', 'handfuls', 'горсть', 'горсти']);
addUnits('scoop', ['skup', 'ölçek', 'olcek', 'scoop', 'scoops', 'мерная', 'мерные']);
addUnits('serving', ['porsiya', 'porsiyon', 'serving', 'servings', 'порция', 'порции', 'порций']);

const lower = (s: string) => s.toLocaleLowerCase();

function readNumber(token: string): number | null {
  const w = lower(token);
  if (w in NUMBER_WORDS) return NUMBER_WORDS[w];
  const frac = /^(\d+)\/(\d+)$/.exec(w);
  if (frac) return Number(frac[2]) > 0 ? Number(frac[1]) / Number(frac[2]) : null;
  const n = Number(w.replace(',', '.'));
  return /^\d+([.,]\d+)?$/.test(w) && n > 0 ? n : null;
}

/** "200g", "3x", "x3", "150гр": a number glued to a unit. */
function readGlued(token: string): { n: number; unit: string } | null {
  const m = /^(\d+(?:[.,]\d+)?)([^\d\s.,]+)$/u.exec(token) ?? /^(x)(\d+)$/i.exec(token);
  if (!m) return null;
  if (m[1].toLowerCase() === 'x') return { n: Number(m[2]), unit: 'x' };
  return { n: Number(m[1].replace(',', '.')), unit: lower(m[2]) };
}

function applyUnit(q: FoodQuantity, n: number, unit: string | null): boolean {
  if (unit && unit in MASS_UNITS) {
    q.grams = Math.round(n * MASS_UNITS[unit]);
    return true;
  }
  if (unit && unit in PORTION_UNITS) {
    q.count = n;
    q.portion = PORTION_UNITS[unit];
    return true;
  }
  return false;
}

export function parseFoodQuantity(text: string): FoodQuantity {
  // "3x yumurta" / "çay qaşığı" → handle the two-word teaspoon names first.
  const cleaned = text
    .trim()
    .replace(/(çay qaşığı|cay qasigi|çay kaşığı|cay kasigi|чайная ложка|чайные ложки|чайных ложек|ч\.\s?л\.?)/giu, ' tsp ')
    .replace(/(ст\.\s?л\.?|столовая ложка|столовые ложки|столовых ложек|xörək qaşığı|yemek kaşığı)/giu, ' tbsp ');
  const tokens = cleaned.split(/\s+/).filter(Boolean);
  const q: FoodQuantity = { name: text.trim(), count: null, portion: null, grams: null };
  if (!tokens.length) return q;

  const used = new Set<number>();
  const tryAt = (i: number): boolean => {
    const glued = readGlued(tokens[i]);
    if (glued && glued.n > 0) {
      if (glued.unit === 'x' || applyUnit(q, glued.n, glued.unit)) {
        if (glued.unit === 'x') q.count = glued.n;
        used.add(i);
        return true;
      }
      return false;
    }
    const n = readNumber(tokens[i]);
    if (n === null) return false;
    used.add(i);
    const next = tokens[i + 1];
    if (next && applyUnit(q, n, lower(next))) used.add(i + 1);
    else q.count = n;
    return true;
  };

  // The amount usually comes first ("3 yumurta"), otherwise last ("yumurta 3", "toyuq 200 q").
  if (!tryAt(0)) {
    const last = tokens.length - 1;
    const prev = tokens.length - 2;
    if (last > 0 && !(prev >= 0 && readNumber(tokens[prev]) !== null && tryAt(prev))) tryAt(last);
  }
  // Nothing besides the amount was typed: keep the text as the name.
  const name = tokens.filter((_, i) => !used.has(i)).join(' ').trim();
  if (!used.size || !name) return { name: text.trim(), count: null, portion: null, grams: null };
  return { ...q, name };
}

/** Grams for a database food: typed grams, or count × the matching (or usual) portion. */
export function gramsFor(g: GenericFood, q: FoodQuantity): number | null {
  if (q.grams) return q.grams;
  if (!q.count) return null;
  const portion = (q.portion && g.portions.find((p) => p.key === q.portion)) || g.portions[0];
  return Math.round(q.count * portion.grams);
}

export const hasQuantity = (q: FoodQuantity) => q.grams !== null || q.count !== null;
