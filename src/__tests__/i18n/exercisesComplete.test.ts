import { EXERCISE_SEED } from '../../data/exercises';
import { exercisesAz, exercisesRu, exercisesTr } from '../../i18n/exercises';

describe.each([
  ['ru', exercisesRu],
  ['az', exercisesAz],
  ['tr', exercisesTr],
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
