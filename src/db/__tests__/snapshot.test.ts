/**
 * @jest-environment node
 */
import { localDay } from '../../lib/dates';
import { bodyWeightRepository } from '../../repositories/bodyWeightRepository';
import { foodRepository } from '../../repositories/foodRepository';
import { profileRepository } from '../../repositories/profileRepository';
import { waterRepository } from '../../repositories/waterRepository';
import { coachSummaryFrom, buildUserSnapshot } from '../../services/userSnapshot';
import { baseProfile } from '../../__tests__/ui/testUtils';
import { migrate } from '../migrations';
import { createTestDb } from './nodeSqliteDb';

// eslint-disable-next-line @typescript-eslint/no-require-imports -- jest.mock factories can't use imports
jest.mock('expo-crypto', () => ({ randomUUID: () => require('node:crypto').randomUUID() }));

describe('profile name', () => {
  it('stores a trimmed name and keeps it when a save omits it', async () => {
    const db = createTestDb();
    await migrate(db);
    let p = await profileRepository.save(db, { ...baseProfile, name: '  Fuad   Ə. ' });
    expect(p.name).toBe('Fuad Ə.');
    p = await profileRepository.save(db, { ...baseProfile, daysPerWeek: 4 });
    expect(p.name).toBe('Fuad Ə.');
    p = await profileRepository.update(db, { name: '' });
    expect(p.name).toBeNull();
    db.close();
  });
});

describe('user snapshot', () => {
  it('collects today’s intake, targets, body data and tips in one call', async () => {
    const db = createTestDb();
    await migrate(db);
    const profile = await profileRepository.save(db, { ...baseProfile, name: 'Aysel', carbsTargetG: 300, fatTargetG: 80 });
    const today = localDay();
    await bodyWeightRepository.upsert(db, today, 80);
    await foodRepository.addEntry(db, {
      day: today,
      meal: 'lunch',
      foodId: null,
      name: 'Plov',
      servings: 1,
      perServing: { calories: 700, proteinG: 25, carbsG: 90, fatG: 25 },
    });
    await waterRepository.add(db, today, 500);

    const s = await buildUserSnapshot(db, profile);
    expect(s.person).toMatchObject({ name: 'Aysel', heightCm: 180, weightKg: 80 });
    expect(s.today.intake).toMatchObject({ calories: 700, proteinG: 25, carbsG: 90, fatG: 25, entries: 1 });
    expect(s.today.targets).toEqual({ calories: 2800, proteinG: 145, carbsG: 300, fatG: 80 });
    expect(s.today.waterMl).toBe(500);
    expect(s.guide.find((t) => t.key === 'proteinLeft')?.params).toEqual({ grams: 120 });

    const coach = coachSummaryFrom(s);
    expect(JSON.stringify(coach)).not.toContain('Aysel');
    expect(coach.today).toMatchObject({ calories: 700, proteinG: 25, carbsG: 90, fatG: 25 });
    db.close();
  });
});
