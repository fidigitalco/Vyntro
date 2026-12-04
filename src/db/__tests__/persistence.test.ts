/**
 * @jest-environment node
 */
import { migrate, SCHEMA_VERSION } from '../migrations';
import { createTestDb } from './nodeSqliteDb';
import { profileRepository, type ProfileInput } from '../../repositories/profileRepository';
import { bodyWeightRepository } from '../../repositories/bodyWeightRepository';

// eslint-disable-next-line @typescript-eslint/no-require-imports -- jest.mock factories can't use imports
jest.mock('expo-crypto', () => ({ randomUUID: () => require('node:crypto').randomUUID() }));

const baseProfile: ProfileInput = {
  goal: 'build_muscle',
  experience: 'beginner',
  daysPerWeek: 3,
  equipment: 'full_gym',
  unitSystem: 'metric',
  birthYear: 1995,
  heightCm: 178,
  sex: null,
  targetWeightKg: null,
  focusAreas: ['back', 'biceps'],
  calorieTarget: 2600,
  proteinTargetG: 140,
  carbsTargetG: null,
  fatTargetG: null,
  progressionEnabled: true,
  onboardingCompletedAt: '2026-11-27T10:00:00.000Z',
};

describe('migrations', () => {
  it('migrates a fresh database to the latest version and is idempotent', async () => {
    const db = createTestDb();
    await migrate(db);
    await migrate(db);
    const v = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version', []);
    expect(v?.user_version).toBe(SCHEMA_VERSION);
    const tables = await db.getAllAsync<{ name: string }>("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name", []);
    expect(tables.map((t) => t.name)).toEqual(
      expect.arrayContaining(['profile', 'exercises', 'plans', 'workouts', 'workout_sets', 'foods', 'food_entries']),
    );
    db.close();
  });

  it('refuses to open a database from a newer app version', async () => {
    const db = createTestDb();
    await db.execAsync(`PRAGMA user_version = ${SCHEMA_VERSION + 1}`);
    await expect(migrate(db)).rejects.toThrow(/newer than this app supports/);
    db.close();
  });
});

describe('profileRepository', () => {
  it('returns null before onboarding, then round-trips all fields', async () => {
    const db = createTestDb();
    await migrate(db);
    expect(await profileRepository.get(db)).toBeNull();

    const saved = await profileRepository.save(db, baseProfile);
    expect(saved).toMatchObject(baseProfile);
    expect(saved.createdAt).toBeTruthy();
    db.close();
  });

  it('updates a subset of fields and keeps a single row', async () => {
    const db = createTestDb();
    await migrate(db);
    await profileRepository.save(db, baseProfile);
    const updated = await profileRepository.update(db, { unitSystem: 'imperial', progressionEnabled: false });
    expect(updated.unitSystem).toBe('imperial');
    expect(updated.progressionEnabled).toBe(false);
    expect(updated.focusAreas).toEqual(['back', 'biceps']);
    const count = await db.getFirstAsync<{ n: number }>('SELECT COUNT(*) AS n FROM profile', []);
    expect(count?.n).toBe(1);
    db.close();
  });

  it('rejects invalid input', async () => {
    const db = createTestDb();
    await migrate(db);
    await expect(profileRepository.save(db, { ...baseProfile, daysPerWeek: 9 })).rejects.toThrow(/1–7/);
    await expect(profileRepository.save(db, { ...baseProfile, heightCm: 20 })).rejects.toThrow(/Height/);
    db.close();
  });
});

describe('bodyWeightRepository', () => {
  it('keeps one entry per day and returns the latest', async () => {
    const db = createTestDb();
    await migrate(db);
    await bodyWeightRepository.upsert(db, '2026-11-25', 80);
    await bodyWeightRepository.upsert(db, '2026-11-26', 79.6);
    await bodyWeightRepository.upsert(db, '2026-11-26', 79.4);
    const all = await bodyWeightRepository.list(db);
    expect(all.map((e) => [e.measuredOn, e.weightKg])).toEqual([
      ['2026-11-25', 80],
      ['2026-11-26', 79.4],
    ]);
    expect((await bodyWeightRepository.latest(db))?.weightKg).toBe(79.4);
    await expect(bodyWeightRepository.upsert(db, '2026-11-27', 5)).rejects.toThrow(/out of range/);
    db.close();
  });
});
