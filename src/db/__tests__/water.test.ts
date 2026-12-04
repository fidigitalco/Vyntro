/**
 * @jest-environment node
 */
import { waterRepository, DEFAULT_WATER_TARGET_ML } from '../../repositories/waterRepository';
import { buildBackup, restoreBackup } from '../../services/backupCore';
import { migrate } from '../migrations';
import { createTestDb } from './nodeSqliteDb';

// eslint-disable-next-line @typescript-eslint/no-require-imports -- jest.mock factories can't use imports
jest.mock('expo-crypto', () => ({ randomUUID: () => require('node:crypto').randomUUID() }));

describe('water tracking', () => {
  it('sums a day, undoes the last entry and validates amounts', async () => {
    const db = createTestDb();
    await migrate(db);
    await waterRepository.add(db, '2026-11-30', 250);
    await waterRepository.add(db, '2026-11-30', 500);
    await waterRepository.add(db, '2026-11-29', 300);
    expect(await waterRepository.totalForDay(db, '2026-11-30')).toBe(750);
    await waterRepository.undoLast(db, '2026-11-30');
    expect(await waterRepository.totalForDay(db, '2026-11-30')).toBe(250);
    await expect(waterRepository.add(db, '2026-11-30', 0)).rejects.toThrow();
    expect(await waterRepository.target(db)).toBe(DEFAULT_WATER_TARGET_ML);
    await waterRepository.setTarget(db, 3000);
    expect(await waterRepository.target(db)).toBe(3000);
    await expect(waterRepository.setTarget(db, 100)).rejects.toThrow();
    db.close();
  });

  it('is included in backups', async () => {
    const db = createTestDb();
    await migrate(db);
    await waterRepository.add(db, '2026-11-30', 400);
    const fresh = createTestDb();
    await migrate(fresh);
    await restoreBackup(fresh, await buildBackup(db));
    expect(await waterRepository.totalForDay(fresh, '2026-11-30')).toBe(400);
    db.close();
    fresh.close();
  });
});
