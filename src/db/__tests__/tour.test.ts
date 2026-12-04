/**
 * @jest-environment node
 */
import { TOUR_STEPS, useTourStore } from '../../state/tourStore';
import { migrate } from '../migrations';
import { createTestDb } from './nodeSqliteDb';

// eslint-disable-next-line @typescript-eslint/no-require-imports -- jest.mock factories can't use imports
jest.mock('expo-crypto', () => ({ randomUUID: () => require('node:crypto').randomUUID() }));

describe('app tour', () => {
  it('starts once for new users, walks all steps and is remembered as seen', async () => {
    const db = createTestDb();
    await migrate(db);
    await useTourStore.getState().startIfFirstTime(db);
    expect(useTourStore.getState().active).toBe(true);

    for (let i = 0; i < TOUR_STEPS.length; i++) useTourStore.getState().next(db);
    expect(useTourStore.getState().active).toBe(false);
    await new Promise((r) => setTimeout(r, 0));

    await useTourStore.getState().startIfFirstTime(db);
    expect(useTourStore.getState().active).toBe(false);

    // Replay from Profile always works.
    useTourStore.getState().start();
    expect(useTourStore.getState()).toMatchObject({ active: true, step: 0 });
    useTourStore.getState().prev();
    expect(useTourStore.getState().step).toBe(0);
    useTourStore.getState().finish(db);
    db.close();
  });

  it('covers every tab', () => {
    expect(new Set(TOUR_STEPS.map((s) => s.tab))).toEqual(new Set(['today', 'train', 'progress', 'nutrition', 'profile']));
  });
});
