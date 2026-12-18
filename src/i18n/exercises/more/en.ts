import type { ExerciseTextMap } from '../types';
import { EXERCISE_TEXT_EN_MORE_A } from './en-a';
import { EXERCISE_TEXT_EN_MORE_B } from './en-b';

/** English texts for the extended library (src/data/exercisesMore.ts). */
export const EXERCISE_TEXT_EN_MORE: ExerciseTextMap = { ...EXERCISE_TEXT_EN_MORE_A, ...EXERCISE_TEXT_EN_MORE_B };
