import { migrate } from '../migrations';
import { foodRepository } from '../../repositories/foodRepository';
import { profileRepository } from '../../repositories/profileRepository';
import { createTestDb } from './nodeSqliteDb';

const base = {
  goal: 'lose_fat' as const,
  experience: 'beginner' as const,
  daysPerWeek: 3,
  equipment: 'full_gym' as const,
  unitSystem: 'metric' as const,
  birthYear: null,
  heightCm: null,
  sex: null,
  targetWeightKg: null,
  focusAreas: [],
  calorieTarget: null,
  proteinTargetG: null,
  carbsTargetG: null,
  fatTargetG: null,
  progressionEnabled: true,
  onboardingCompletedAt: null,
};

describe('barcode foods and profile limits', () => {
  it('saves a scanned food once per barcode and finds it again', async () => {
    const db = createTestDb();
    await migrate(db);
    const a = await foodRepository.saveBarcodeFood(db, '4600494000123', 'Yogurt', { calories: 61, proteinG: 3.2, carbsG: 4.7, fatG: 3.2 });
    const b = await foodRepository.saveBarcodeFood(db, '4600494000123', 'Yogurt 2%', { calories: 70, proteinG: 3, carbsG: 5, fatG: 2 });
    expect(b.id).toBe(a.id);
    expect((await foodRepository.findByBarcode(db, '4600494000123'))?.name).toBe('Yogurt 2%');
    expect(await foodRepository.findByBarcode(db, '00000000')).toBeNull();
    db.close();
  });

  it('stores limitations, session length and pace, and keeps them when omitted', async () => {
    const db = createTestDb();
    await migrate(db);
    await profileRepository.save(db, { ...base, limitations: ['knee', 'shoulder'], sessionMinutes: 45, goalPace: 'fast' });
    await profileRepository.update(db, { daysPerWeek: 4 });
    expect(await profileRepository.get(db)).toMatchObject({ limitations: ['knee', 'shoulder'], sessionMinutes: 45, goalPace: 'fast', daysPerWeek: 4 });
    await profileRepository.save(db, base);
    expect((await profileRepository.get(db))?.goalPace).toBe('fast');
    db.close();
  });
});
