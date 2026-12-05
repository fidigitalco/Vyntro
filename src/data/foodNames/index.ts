/** Food display names and search words for the languages added after the first four (en, ru, az, tr). */
import { foodAliasesEs, foodNamesEs } from './es';
import { foodAliasesPt, foodNamesPt } from './pt';
import { foodAliasesFr, foodNamesFr } from './fr';
import { foodAliasesIt, foodNamesIt } from './it';
import { foodAliasesDe, foodNamesDe } from './de';
import { foodAliasesPl, foodNamesPl } from './pl';
import { foodAliasesUk, foodNamesUk } from './uk';
import { foodAliasesId, foodNamesId } from './id';
import { foodAliasesZh, foodNamesZh } from './zh';
import { foodAliasesJa, foodNamesJa } from './ja';
import { foodAliasesKo, foodNamesKo } from './ko';
import { foodAliasesHi, foodNamesHi } from './hi';

export type ExtraFoodLang = 'es' | 'pt' | 'fr' | 'it' | 'de' | 'pl' | 'uk' | 'id' | 'zh' | 'ja' | 'ko' | 'hi';

export const EXTRA_FOOD_NAMES: Record<ExtraFoodLang, Record<string, string>> = {
  es: foodNamesEs,
  pt: foodNamesPt,
  fr: foodNamesFr,
  it: foodNamesIt,
  de: foodNamesDe,
  pl: foodNamesPl,
  uk: foodNamesUk,
  id: foodNamesId,
  zh: foodNamesZh,
  ja: foodNamesJa,
  ko: foodNamesKo,
  hi: foodNamesHi,
};

export const EXTRA_FOOD_ALIASES: Record<ExtraFoodLang, Record<string, string[]>> = {
  es: foodAliasesEs,
  pt: foodAliasesPt,
  fr: foodAliasesFr,
  it: foodAliasesIt,
  de: foodAliasesDe,
  pl: foodAliasesPl,
  uk: foodAliasesUk,
  id: foodAliasesId,
  zh: foodAliasesZh,
  ja: foodAliasesJa,
  ko: foodAliasesKo,
  hi: foodAliasesHi,
};
