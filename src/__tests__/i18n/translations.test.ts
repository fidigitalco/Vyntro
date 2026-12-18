import { en } from '../../i18n/en';
import { az } from '../../i18n/az';
import { ru } from '../../i18n/ru';
import { tr } from '../../i18n/tr';
import { es } from '../../i18n/es';
import { pt } from '../../i18n/pt';
import { fr } from '../../i18n/fr';
import { it as itDict } from '../../i18n/it';
import { de } from '../../i18n/de';
import { pl } from '../../i18n/pl';
import { uk } from '../../i18n/uk';
import { id } from '../../i18n/id';
import { zh } from '../../i18n/zh';
import { ja } from '../../i18n/ja';
import { ko } from '../../i18n/ko';
import { hi } from '../../i18n/hi';
import { pluralCategory, translateFor, type Lang } from '../../i18n';

type Node = string | { [k: string]: Node };

function leaves(node: Node, prefix = ''): [string, Node][] {
  if (typeof node === 'string') return [[prefix, node]];
  // A plural is an object whose keys are only plural categories (common.equipment.other is a normal key).
  if (Object.keys(node).length > 0 && Object.keys(node).every((k) => ['one', 'few', 'many', 'other'].includes(k))) return [[prefix, node]];
  return Object.entries(node).flatMap(([k, v]) => leaves(v, prefix ? `${prefix}.${k}` : k));
}

const vars = (s: string) => [...s.matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]).sort();
const strings = (n: Node): string[] => (typeof n === 'string' ? [n] : Object.values(n).filter((v): v is string => typeof v === 'string'));

/**
 * Strings allowed to be identical to English: brand/technical terms and
 * pure formatting (numbers, units, punctuation).
 */
const SAME_AS_EN_OK = new Set([
  'common.appName',
  'common.pro',
  'common.units.kg',
  'common.units.cm',
  'common.units.kcal',
  'common.units.g',
  'common.units.lb',
  'common.units.in',
  'common.units.ft',
  'common.units.min',
  'common.units.sec',
  'common.actions.ok',
  'common.unitSystem.metric',
  'common.unitSystem.imperial',
  'common.equipment.kettlebell',
  'workout.summary.setRpe',
  'water.ml',
  'water.ofTarget',
  'water.add',
  // Spelled the same in some languages: "in 5 min" (it), "Name (optional)", "Pro · Lifetime" (de).
  'summary.inMinutes',
  'account.name',
  'profile.tier.lifetime',
]);
const isFormattingOnly = (s: string) => !/[A-Za-z]{3,}/.test(s.replace(/\{\{\w+\}\}/g, ''));
/** Single words can legitimately be the same in another language (Protein, Plan, Kettlebell); whole phrases can't. */
const isSingleWord = (s: string) => s.replace(/\{\{\w+\}\}/g, '').trim().split(/\s+/).filter((w) => /[A-Za-z]{2,}/.test(w)).length <= 1;
const TECH_TERMS = /^(RPE|1RM|PR|PRO|Pro|Vyntro|VYNTRO|Vyntro Pro|FitFour|FITFOUR|FitFour Pro|CSV|JSON|Apple Health|Health Connect|App Store|Google Play|Push|Pull|kcal|OK)$/;

const enLeaves = new Map(leaves(en as unknown as Node));

describe.each([
  ['ru', ru],
  ['az', az],
  ['tr', tr],
  ['es', es],
  ['pt', pt],
  ['fr', fr],
  ['it', itDict],
  ['de', de],
  ['pl', pl],
  ['uk', uk],
  ['id', id],
  ['zh', zh],
  ['ja', ja],
  ['ko', ko],
  ['hi', hi],
] as const)('%s translation', (lang, dict) => {
  const entries = leaves(dict as unknown as Node);

  it('has exactly the English keys', () => {
    expect(entries.map(([k]) => k).sort()).toEqual([...enLeaves.keys()].sort());
  });

  it('keeps every {{placeholder}} of the English text', () => {
    const bad: string[] = [];
    for (const [k, v] of entries) {
      const src = enLeaves.get(k)!;
      const want = vars(strings(src).join(' ')).filter((x, i, a) => a.indexOf(x) === i);
      for (const s of strings(v)) {
        const got = vars(s).filter((x, i, a) => a.indexOf(x) === i);
        // A plural form may omit {{count}} (e.g. "one" written as a word), but must not invent variables.
        if (got.some((g) => !want.includes(g)) || want.filter((w) => w !== 'count').some((w) => !got.includes(w))) bad.push(`${k}: "${s}"`);
      }
    }
    expect(bad).toEqual([]);
  });

  it('provides the plural forms the language needs', () => {
    const bad: string[] = [];
    for (const [k, v] of entries) {
      if (typeof v === 'string') continue;
      // Every category this language's rule can pick, for whole and fractional counts.
      const forms = [...new Set([0, 1, 2, 3, 5, 11, 21, 22, 25, 101, 1.5].map((n) => pluralCategory(lang as Lang, n)))];
      for (const f of forms) if (typeof (v as Record<string, string>)[f] !== 'string' || !(v as Record<string, string>)[f].trim()) bad.push(`${k}.${f}`);
    }
    expect(bad).toEqual([]);
  });

  it('leaves nothing untranslated (identical to English) except technical terms', () => {
    const same: string[] = [];
    for (const [k, v] of entries) {
      if (SAME_AS_EN_OK.has(k)) continue;
      const src = enLeaves.get(k)!;
      for (const [a, b] of strings(v).map((s, i) => [s, strings(src)[i]])) {
        if (a === b && !isFormattingOnly(a) && !isSingleWord(a) && !TECH_TERMS.test(a.trim())) same.push(`${k}: "${a}"`);
      }
    }
    expect(same).toEqual([]);
  });

  it('renders plurals correctly', () => {
    expect(translateFor(lang, 'common.count.sets', { count: 1 })).toMatch(/1/);
    expect(translateFor(lang, 'common.count.sets', { count: 5 })).toMatch(/5/);
  });
});

describe('Russian plural rules', () => {
  it.each([
    [1, 'one'],
    [2, 'few'],
    [4, 'few'],
    [5, 'many'],
    [11, 'many'],
    [12, 'many'],
    [21, 'one'],
    [22, 'few'],
    [25, 'many'],
    [111, 'many'],
    [1.5, 'other'],
  ])('%s → %s', (n, cat) => {
    expect(pluralCategory('ru', n)).toBe(cat);
  });
});
