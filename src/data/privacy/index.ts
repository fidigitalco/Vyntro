import type { Lang } from '../../i18n';
import az from './az.json';
import en from './en.json';
import ru from './ru.json';
import tr from './tr.json';
import esPolicy from './es.json';
import ptPolicy from './pt.json';
import frPolicy from './fr.json';
import itPolicy from './it.json';
import dePolicy from './de.json';
import plPolicy from './pl.json';
import ukPolicy from './uk.json';
import idPolicy from './id.json';
import zhPolicy from './zh.json';
import jaPolicy from './ja.json';
import koPolicy from './ko.json';
import hiPolicy from './hi.json';

/**
 * The privacy policy per language. en.json is the source; the others are
 * translations (scripts/build-privacy-html.js builds the hosted pages from them).
 */
export interface PrivacySection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  after?: string[];
}

export interface PrivacyPolicy {
  title: string;
  effectiveDate: string;
  effectiveLabel: string;
  developerName: string;
  contactEmail: string;
  intro: string;
  sections: PrivacySection[];
}

const POLICIES: Partial<Record<Lang, PrivacyPolicy>> = {
  en,
  ru,
  az,
  tr,
  es: esPolicy,
  pt: ptPolicy,
  fr: frPolicy,
  it: itPolicy,
  de: dePolicy,
  pl: plPolicy,
  uk: ukPolicy,
  id: idPolicy,
  zh: zhPolicy,
  ja: jaPolicy,
  ko: koPolicy,
  hi: hiPolicy,
};

/** The policy in `lang`, falling back to English when no translation exists. */
export function getPrivacyPolicy(lang: Lang): PrivacyPolicy {
  return POLICIES[lang] ?? en;
}
