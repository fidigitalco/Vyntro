export interface ExerciseText {
  name: string;
  instructions: string;
  safetyNotes: string;
}

export type ExerciseTextMap = Record<string, ExerciseText>;
