/**
 * @jest-environment node
 */
import { usageRepository } from '../../repositories/usageRepository';
import { workoutRepository } from '../../repositories/workoutRepository';
import { migrate } from '../migrations';
import { createTestDb } from './nodeSqliteDb';

// eslint-disable-next-line @typescript-eslint/no-require-imports -- jest.mock factories can't use imports
jest.mock('expo-crypto', () => ({ randomUUID: () => require('node:crypto').randomUUID() }));

describe('monthly AI usage', () => {
  it('counts per feature and month, and resets in a new month', async () => {
    const db = createTestDb();
    await migrate(db);
    expect(await usageRepository.left(db, 'aiCoach', 5, '2026-12')).toBe(5);
    for (let i = 0; i < 5; i++) await usageRepository.record(db, 'aiCoach', '2026-12');
    expect(await usageRepository.left(db, 'aiCoach', 5, '2026-12')).toBe(0);
    expect(await usageRepository.left(db, 'foodScan', 5, '2026-12')).toBe(5);
    expect(await usageRepository.left(db, 'aiCoach', 5, '2027-01')).toBe(5);
  });
});

describe('free history window', () => {
  it('hides completed workouts older than the window without deleting them', async () => {
    const db = createTestDb();
    await migrate(db);
    const insert = (id: string, startedAt: string, status = 'completed') =>
      db.runAsync(`INSERT INTO workouts (id, name, started_at, ended_at, status) VALUES (?, ?, ?, ?, ?)`, [id, id, startedAt, startedAt, status]);
    await insert('old', '2026-09-01T10:00:00.000Z');
    await insert('recent', '2026-11-20T10:00:00.000Z');
    await insert('active', '2026-11-25T10:00:00.000Z', 'active');
    const since = '2026-11-02T00:00:00.000Z';

    expect((await workoutRepository.history(db, 50, 0, since)).map((w) => w.id)).toEqual(['recent']);
    expect(await workoutRepository.countCompletedBefore(db, since)).toBe(1);
    expect((await workoutRepository.history(db, 50, 0)).map((w) => w.id)).toEqual(['recent', 'old']);
  });
});
