import type { Exercise } from '../../domain/models';
import { currentLang, type Lang } from '../index';
import { exercisesAz } from './az';
import { exercisesRu } from './ru';
import { exercisesTr } from './tr';
import { exercisesEs } from './es';
import { exercisesPt } from './pt';
import { exercisesFr } from './fr';
import { exercisesIt } from './it';
import { exercisesDe } from './de';
import { exercisesPl } from './pl';
import { exercisesUk } from './uk';
import { exercisesId } from './id';
import { exercisesZh } from './zh';
import { exercisesJa } from './ja';
import { exercisesKo } from './ko';
import { exercisesHi } from './hi';
import type { ExerciseText, ExerciseTextMap } from './types';

export type { ExerciseText };

const MAPS: Record<Exclude<Lang, 'en'>, ExerciseTextMap> = {
  ru: exercisesRu,
  az: exercisesAz,
  tr: exercisesTr,
  es: exercisesEs,
  pt: exercisesPt,
  fr: exercisesFr,
  it: exercisesIt,
  de: exercisesDe,
  pl: exercisesPl,
  uk: exercisesUk,
  id: exercisesId,
  zh: exercisesZh,
  ja: exercisesJa,
  ko: exercisesKo,
  hi: exercisesHi,
};

/**
 * Name, instructions and safety notes of an exercise in the current language.
 * Built-in exercises are stored in English; custom exercises are shown as the user typed them.
 */
export function exerciseText(e: Pick<Exercise, 'id' | 'name' | 'instructions' | 'safetyNotes' | 'isCustom'>, lang: Lang = currentLang()): ExerciseText {
  if (!e.isCustom && lang !== 'en') {
    const t = MAPS[lang][e.id];
    if (t) return t;
  }
  return { name: e.name, instructions: e.instructions, safetyNotes: e.safetyNotes };
}

/** Localised exercise name. */
export const exerciseName = (e: Pick<Exercise, 'id' | 'name' | 'instructions' | 'safetyNotes' | 'isCustom'>, lang?: Lang) => exerciseText(e, lang).name;

export { exercisesAz, exercisesRu, exercisesTr };
