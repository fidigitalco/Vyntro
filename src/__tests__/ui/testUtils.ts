/**
 * Shared helpers for UI tests. Screens run against a real in-memory SQLite
 * database (Node's built-in engine) through the same Db interface the app
 * uses, so these tests exercise UI → repository → SQL end to end.
 */
import { Alert } from 'react-native';
import { createTestDb } from '../../db/__tests__/nodeSqliteDb';
import { migrate } from '../../db/migrations';
import type { Db } from '../../db/types';
import type { ProfileInput } from '../../repositories/profileRepository';

export const baseProfile: ProfileInput = {
  goal: 'build_muscle',
  experience: 'beginner',
  daysPerWeek: 3,
  equipment: 'full_gym',
  unitSystem: 'metric',
  birthYear: 1996,
  heightCm: 180,
  sex: null,
  targetWeightKg: null,
  focusAreas: [],
  calorieTarget: 2800,
  proteinTargetG: 145,
  carbsTargetG: null,
  fatTargetG: null,
  progressionEnabled: true,
  onboardingCompletedAt: '2026-11-01T00:00:00.000Z',
};

export async function freshDb(): Promise<Db & { close(): void }> {
  const db = createTestDb();
  await migrate(db);
  (globalThis as unknown as { __testDb: Db }).__testDb = db;
  return db;
}

/** Makes Alert.alert immediately press the button with the given text. */
export function autoPressAlert(buttonText: string) {
  return jest.spyOn(Alert, 'alert').mockImplementation((_title, _msg, buttons) => {
    buttons?.find((b) => b.text === buttonText)?.onPress?.();
  });
}
