import { EXERCISE_SEED } from '../../data/exercises';
import { exercisesAz, exercisesRu, exercisesTr } from '../../i18n/exercises';
import { exercisesEs } from '../../i18n/exercises/es';
import { exercisesPt } from '../../i18n/exercises/pt';
import { exercisesFr } from '../../i18n/exercises/fr';
import { exercisesIt } from '../../i18n/exercises/it';
import { exercisesDe } from '../../i18n/exercises/de';
import { exercisesPl } from '../../i18n/exercises/pl';
import { exercisesUk } from '../../i18n/exercises/uk';
import { exercisesId } from '../../i18n/exercises/id';
import { exercisesZh } from '../../i18n/exercises/zh';
import { exercisesJa } from '../../i18n/exercises/ja';
import { exercisesKo } from '../../i18n/exercises/ko';
import { exercisesHi } from '../../i18n/exercises/hi';

describe.each([
  ['ru', exercisesRu],
  ['az', exercisesAz],
  ['tr', exercisesTr],
  ['es', exercisesEs],
  ['pt', exercisesPt],
  ['fr', exercisesFr],
  ['it', exercisesIt],
  ['de', exercisesDe],
  ['pl', exercisesPl],
  ['uk', exercisesUk],
  ['id', exercisesId],
  ['zh', exercisesZh],
  ['ja', exercisesJa],
  ['ko', exercisesKo],
  ['hi', exercisesHi],
])('exercise texts (%s)', (_lang, map) => {
  it('covers every built-in exercise with non-empty, translated text', () => {
    const ids = EXERCISE_SEED.map((e) => e.id);
    expect(Object.keys(map).sort()).toEqual([...ids].sort());
    for (const e of EXERCISE_SEED) {
      const t = map[e.id];
      expect(t.name.trim()).not.toBe('');
      expect(t.instructions.trim()).not.toBe('');
      expect(t.safetyNotes.trim()).not.toBe('');
      // Instructions must not be left in English.
      expect(t.instructions).not.toBe(e.instructions);
      expect(t.safetyNotes).not.toBe(e.safetyNotes);
    }
  });
});
