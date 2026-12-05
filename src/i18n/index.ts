import { getLocales } from 'expo-localization';
import { create } from 'zustand';
import { az } from './az';
import { en, type Translation, type TKey } from './en';
import { ru } from './ru';
import { tr } from './tr';
import { es } from './es';
import { pt } from './pt';
import { fr } from './fr';
import { it } from './it';
import { de } from './de';
import { pl } from './pl';
import { uk } from './uk';
import { id } from './id';
import { zh } from './zh';
import { ja } from './ja';
import { ko } from './ko';
import { hi } from './hi';
import type { Params, Plural } from './types';

export type { TKey, Translation };

export type Lang = 'en' | 'ru' | 'az' | 'tr' | 'es' | 'pt' | 'fr' | 'it' | 'de' | 'pl' | 'uk' | 'id' | 'zh' | 'ja' | 'ko' | 'hi';

/** Language names are always shown in their own language. */
export const LANGUAGES: { code: Lang; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'pt', label: 'Português' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' },
  { code: 'it', label: 'Italiano' },
  { code: 'pl', label: 'Polski' },
  { code: 'tr', label: 'Türkçe' },
  { code: 'az', label: 'Azərbaycanca' },
  { code: 'ru', label: 'Русский' },
  { code: 'uk', label: 'Українська' },
  { code: 'id', label: 'Bahasa Indonesia' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'zh', label: '简体中文' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
];

const DICTS: Record<Lang, Translation> = { en, ru, az, tr, es, pt, fr, it, de, pl, uk, id, zh, ja, ko, hi };

/** BCP-47 locales for dates and numbers. */
export const INTL_LOCALE: Record<Lang, string> = {
  en: 'en-US',
  ru: 'ru-RU',
  az: 'az-Latn-AZ',
  tr: 'tr-TR',
  es: 'es-ES',
  pt: 'pt-BR',
  fr: 'fr-FR',
  it: 'it-IT',
  de: 'de-DE',
  pl: 'pl-PL',
  uk: 'uk-UA',
  id: 'id-ID',
  zh: 'zh-Hans-CN',
  ja: 'ja-JP',
  ko: 'ko-KR',
  hi: 'hi-IN',
};

export function isLang(v: unknown): v is Lang {
  return typeof v === 'string' && v in DICTS;
}

export function deviceLanguage(): Lang {
  try {
    for (const l of getLocales()) if (isLang(l.languageCode)) return l.languageCode;
  } catch {
    // ignore — fall back to English
  }
  return 'en';
}

/** Slavic one/few/many (ru, uk; pl has no "one" for 21, 31…). */
function slavic(n: number, pl: boolean): keyof Plural {
  if (!Number.isInteger(n)) return 'other';
  const m10 = n % 10;
  const m100 = n % 100;
  if (pl ? n === 1 : m10 === 1 && m100 !== 11) return 'one';
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'few';
  return 'many';
}

export function pluralCategory(lang: Lang, n: number): keyof Plural {
  switch (lang) {
    case 'ru':
    case 'uk':
      return slavic(n, false);
    case 'pl':
      return slavic(n, true);
    case 'en':
    case 'de':
    case 'it':
    case 'es':
      return n === 1 ? 'one' : 'other';
    case 'fr':
    case 'pt':
    case 'hi':
      return n >= 0 && n < 2 ? 'one' : 'other';
    default:
      return 'other'; // az, tr, id, zh, ja, ko: nouns don't inflect after numerals
  }
}

function lookup(dict: Translation, key: string): string | Plural | undefined {
  let node: unknown = dict;
  for (const part of key.split('.')) {
    if (node && typeof node === 'object' && part in (node as object)) node = (node as Record<string, unknown>)[part];
    else return undefined;
  }
  return typeof node === 'string' || (node && typeof node === 'object' && 'other' in node) ? (node as string | Plural) : undefined;
}

const interpolate = (s: string, params?: Params) =>
  params ? s.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in params ? String(params[k]) : m)) : s;

/** Translate a key for a given language. Plural keys need a numeric `count` param. */
export function translateFor(lang: Lang, key: TKey, params?: Params): string {
  const v = lookup(DICTS[lang], key) ?? lookup(en, key);
  if (v === undefined) return key;
  if (typeof v === 'string') return interpolate(v, params);
  const n = Number(params?.count ?? 0);
  const cat = pluralCategory(lang, n);
  return interpolate(v[cat] ?? v.other, params);
}

interface I18nState {
  lang: Lang;
  setLang(lang: Lang): void;
}

export const useI18n = create<I18nState>((set) => ({
  lang: deviceLanguage(),
  setLang: (lang) => set({ lang }),
}));

export const currentLang = () => useI18n.getState().lang;

/** Translate with the current language. Use `useT()` inside components so they re-render on language change. */
export function translate(key: TKey, params?: Params): string {
  return translateFor(currentLang(), key, params);
}

export type TFunction = (key: TKey, params?: Params) => string;

/** Hook: returns a translate function bound to the current language (re-renders on change). */
export function useT(): TFunction {
  const lang = useI18n((s) => s.lang);
  return (key, params) => translateFor(lang, key, params);
}

export const useLang = () => useI18n((s) => s.lang);

// ---------- Formatting ----------

export function formatDate(date: Date | string | number, opts: Intl.DateTimeFormatOptions, lang: Lang = currentLang()): string {
  const d = date instanceof Date ? date : new Date(date);
  try {
    return d.toLocaleDateString(INTL_LOCALE[lang], opts);
  } catch {
    return d.toLocaleDateString(undefined, opts);
  }
}

export function formatDateTime(date: Date | string | number, opts: Intl.DateTimeFormatOptions, lang: Lang = currentLang()): string {
  const d = date instanceof Date ? date : new Date(date);
  try {
    return d.toLocaleString(INTL_LOCALE[lang], opts);
  } catch {
    return d.toLocaleString(undefined, opts);
  }
}

/** Formats a YYYY-MM-DD local day. */
export function formatDay(day: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }, lang: Lang = currentLang()) {
  const [y, m, d] = day.split('-').map(Number);
  return formatDate(new Date(y, m - 1, d), opts, lang);
}

export function formatCurrency(amount: number, currency: string, lang: Lang = currentLang()): string {
  try {
    return new Intl.NumberFormat(INTL_LOCALE[lang], { style: 'currency', currency }).format(amount);
  } catch {
    return `${currency === 'USD' ? '$' : currency + ' '}${amount.toFixed(2)}`;
  }
}

// ---------- Errors ----------

/**
 * An error whose user-facing text is a translation key. `message` holds the
 * English text so logs and tests stay readable.
 */
export class AppError extends Error {
  constructor(
    readonly key: TKey,
    readonly params?: Params,
  ) {
    super(translateFor('en', key, params));
    this.name = 'AppError';
  }
}

/** User-facing text for any thrown value, translated when possible. */
export function errorText(e: unknown, t: TFunction = translate): string {
  if (e instanceof AppError) return t(e.key, e.params);
  if (e instanceof Error) return e.message;
  return String(e);
}
