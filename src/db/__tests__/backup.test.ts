/**
 * @jest-environment node
 */
import { PLAN_TEMPLATES } from '../../data/templates';
import { bodyWeightRepository } from '../../repositories/bodyWeightRepository';
import { exerciseRepository } from '../../repositories/exerciseRepository';
import { foodRepository } from '../../repositories/foodRepository';
import { planRepository } from '../../repositories/planRepository';
import { profileRepository } from '../../repositories/profileRepository';
import { workoutRepository } from '../../repositories/workoutRepository';
import { backupToCsv, buildBackup, deleteAllData, parseBackup, restoreBackup, toCsv, workoutsCsv } from '../../services/backupCore';
import { migrate, SCHEMA_VERSION } from '../migrations';
import { createTestDb } from './nodeSqliteDb';

// eslint-disable-next-line @typescript-eslint/no-require-imports -- jest.mock factories can't use imports
jest.mock('expo-crypto', () => ({ randomUUID: () => require('node:crypto').randomUUID() }));

async function seeded() {
  const db = createTestDb();
  await migrate(db);
  await profileRepository.save(db, {
    goal: 'build_muscle', experience: 'beginner', daysPerWeek: 3, equipment: 'full_gym', unitSystem: 'metric',
    birthYear: 1995, heightCm: 180, sex: null, targetWeightKg: null, focusAreas: [], calorieTarget: 2800,
    proteinTargetG: 150, carbsTargetG: null, fatTargetG: null, progressionEnabled: true, onboardingCompletedAt: '2026-11-01T00:00:00Z',
  });
  await bodyWeightRepository.upsert(db, '2026-11-20', 80);
  const custom = await exerciseRepository.createCustom(db, {
    name: 'Pendulum Squat', primaryMuscle: 'quads', secondaryMuscles: [], equipment: 'machine', loadType: 'weighted', mechanic: 'compound', weightIncrementKg: 5,
  });
  const planId = await planRepository.createFromTemplate(db, PLAN_TEMPLATES[0]);
  const wid = await workoutRepository.start(db, { name: 'Legs' });
  await workoutRepository.addExercise(db, wid, custom.id);
  const w = (await workoutRepository.get(db, wid))!;
  await workoutRepository.updateSet(db, w.exercises[0].sets[0].id, { weightKg: 100, reps: 10, completed: true });
  await workoutRepository.complete(db, wid);
  await foodRepository.addEntry(db, { day: '2026-11-20', meal: 'lunch', foodId: null, name: 'Rice, "jasmine"', servings: 1, perServing: { calories: 200, proteinG: 4, carbsG: 44, fatG: 0.5 } });
  return { db, planId, wid, customId: custom.id };
}

describe('backup', () => {
  it('exports everything as one CSV and imports it back unchanged', async () => {
    const { db } = await seeded();
    // Text with commas, quotes, line breaks and an empty value must survive the trip.
    await foodRepository.addEntry(db, { day: '2026-11-21', meal: 'dinner', foodId: null, name: 'Soup,\n"home" style', servings: 1.5, perServing: { calories: 120, proteinG: 6, carbsG: 10, fatG: 3 } });
    const original = await buildBackup(db);
    const csv = backupToCsv(original);
    expect(csv.startsWith('#Vyntro backup,format=1,')).toBe(true);
    expect(csv).toContain('#table,workouts');

    const parsed = parseBackup(csv);
    expect(parsed.schemaVersion).toBe(SCHEMA_VERSION);
    expect(parsed.exportedAt).toBe(original.exportedAt);

    const fresh = createTestDb();
    await migrate(fresh);
    await restoreBackup(fresh, parsed);
    const again = await buildBackup(fresh);
    for (const t of Object.keys(original.tables)) {
      // The exercise library is re-seeded on restore; compare it by ids only.
      if (t === 'exercises') {
        expect(again.tables[t].map((r) => r.id).sort()).toEqual(original.tables[t].map((r) => r.id).sort());
        continue;
      }
      expect({ t, rows: again.tables[t] }).toEqual({ t, rows: original.tables[t] });
    }
    db.close();
    fresh.close();
  });

  it('still imports older JSON backups and rejects other CSV files', async () => {
    const { db } = await seeded();
    expect(parseBackup(JSON.stringify(await buildBackup(db))).app).toBe('Vyntro');
    expect(() => parseBackup('date,weight\n2026-11-20,80\n')).toThrow();
    db.close();
  });

  it('round-trips all user data into a fresh database', async () => {
    const { db, wid, customId } = await seeded();
    const backup = parseBackup(JSON.stringify(await buildBackup(db)));
    expect(backup.schemaVersion).toBe(SCHEMA_VERSION);

    const fresh = createTestDb();
    await migrate(fresh);
    await restoreBackup(fresh, backup);

    expect((await profileRepository.get(fresh))?.proteinTargetG).toBe(150);
    expect((await bodyWeightRepository.latest(fresh))?.weightKg).toBe(80);
    expect((await exerciseRepository.get(fresh, customId))?.name).toBe('Pendulum Squat');
    const w = await workoutRepository.get(fresh, wid);
    expect(w?.exercises[0].sets[0]).toMatchObject({ weightKg: 100, reps: 10, completed: true });
    expect((await planRepository.list(fresh)).length).toBe(1);
    expect((await foodRepository.entriesForDay(fresh, '2026-11-20'))[0].name).toBe('Rice, "jasmine"');
    db.close();
    fresh.close();
  });

  it('rejects files that are not Vyntro backups or are from a newer version', () => {
    expect(() => parseBackup('nope')).toThrow(/isn’t a FitFour backup/);
    expect(() => parseBackup('{broken')).toThrow(/not JSON/);
    expect(() => parseBackup('#Vyntro backup,format=1,schema=999,exported=x\n')).toThrow(/newer version/);
    expect(() => parseBackup('{"app":"Other"}')).toThrow(/isn’t a FitFour backup/);
    expect(() => parseBackup(JSON.stringify({ app: 'Vyntro', format: 1, schemaVersion: 999, tables: {} }))).toThrow(/newer version/);
  });

  it('a failed restore leaves existing data untouched', async () => {
    const { db } = await seeded();
    const bad = await buildBackup(db);
    bad.tables.workout_sets = [{ id: 'x', workout_exercise_id: 'does-not-exist', set_index: 0 }];
    await expect(restoreBackup(db, bad)).rejects.toThrow();
    expect((await workoutRepository.history(db)).length).toBe(1);
    db.close();
  });

  it('delete-all wipes user data but keeps the exercise library', async () => {
    const { db } = await seeded();
    await deleteAllData(db);
    expect(await profileRepository.get(db)).toBeNull();
    expect((await workoutRepository.history(db)).length).toBe(0);
    expect((await exerciseRepository.list(db)).length).toBeGreaterThan(40);
    db.close();
  });
});

describe('csv', () => {
  it('escapes commas, quotes and newlines', () => {
    expect(toCsv(['a', 'b'], [['x,y', 'say "hi"'], ['line\nbreak', null]])).toBe('a,b\n"x,y","say ""hi"""\n"line\nbreak",');
  });

  it('exports completed sets', async () => {
    const { db } = await seeded();
    const csv = await workoutsCsv(db);
    expect(csv.split('\n')[1]).toMatch(/Legs,Pendulum Squat,1,100,10,,0/);
    db.close();
  });
});
