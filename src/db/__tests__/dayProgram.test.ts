/**
 * @jest-environment node
 */
import { PLAN_TEMPLATES } from '../../data/templates';
import { dayKey, monthCells } from '../../components/MonthCalendar';
import { dayProgramRepository, weekdayOfDay } from '../../repositories/dayProgramRepository';
import { DEFAULT_TARGETS, workoutRepository } from '../../repositories/workoutRepository';
import { planRepository } from '../../repositories/planRepository';
import { migrate } from '../migrations';
import { createTestDb } from './nodeSqliteDb';

// eslint-disable-next-line @typescript-eslint/no-require-imports -- jest.mock factories can't use imports
jest.mock('expo-crypto', () => ({ randomUUID: () => require('node:crypto').randomUUID() }));

describe('calendar day programs', () => {
  it('falls back to the plan day, then lets the user write their own program', async () => {
    const db = createTestDb();
    await migrate(db);
    const planId = await planRepository.createFromTemplate(db, PLAN_TEMPLATES.find((t) => t.id === 'fb3')!);
    await planRepository.setActivePlanId(db, planId);
    const plan = (await planRepository.get(db, planId))!;
    const scheduled = plan.days.find((d) => d.weekday !== null)!;
    // Find a date in Dec 2026 on that weekday.
    let day = '';
    for (let d = 1; d <= 7; d++) if (weekdayOfDay(dayKey(2026, 11, d)) === scheduled.weekday) day = dayKey(2026, 11, d);

    let r = await dayProgramRepository.resolve(db, day);
    expect(r.source).toBe('plan');
    expect(r.exercises.length).toBe(scheduled.exercises.length);

    // Copy and edit: the plan itself stays unchanged.
    await dayProgramRepository.ensure(db, day, { name: 'x', copyFrom: scheduled });
    const copy = (await dayProgramRepository.get(db, day))!;
    expect(copy.name).toBe(scheduled.name);
    await dayProgramRepository.removeExercise(db, copy.exercises[0].id);
    await dayProgramRepository.addExercise(db, day, 'bench_press', { ...DEFAULT_TARGETS, targetSets: 4 }, 'Workout');
    r = await dayProgramRepository.resolve(db, day);
    expect(r.source).toBe('custom');
    expect(r.exercises.at(-1)).toMatchObject({ exerciseId: 'bench_press', targetSets: 4 });
    expect((await planRepository.get(db, planId))!.days.find((d) => d.id === scheduled.id)!.exercises).toHaveLength(scheduled.exercises.length);

    // Starting uses the day's own program.
    const wid = await workoutRepository.start(db, { program: { name: r.name!, exercises: r.exercises } });
    const w = (await workoutRepository.get(db, wid))!;
    expect(w.exercises.map((e) => e.exerciseId)).toEqual(r.exercises.map((e) => e.exerciseId));
    expect(w.exercises.at(-1)!.sets).toHaveLength(4);

    // Rest day and reset.
    await dayProgramRepository.setRest(db, day, true, 'Workout');
    expect((await dayProgramRepository.resolve(db, day)).isRest).toBe(true);
    expect(await dayProgramRepository.inRange(db, '2026-12-01', '2026-12-31')).toEqual([{ day, isRest: true, exercises: scheduled.exercises.length }]);
    await dayProgramRepository.clear(db, day);
    expect((await dayProgramRepository.resolve(db, day)).source).toBe('plan');
    db.close();
  });

  it('writes a program for an empty day and rejects bad dates', async () => {
    const db = createTestDb();
    await migrate(db);
    expect((await dayProgramRepository.resolve(db, '2026-12-25')).source).toBe('none');
    await dayProgramRepository.addExercise(db, '2026-12-25', 'back_squat', DEFAULT_TARGETS, 'Workout');
    const p = (await dayProgramRepository.get(db, '2026-12-25'))!;
    expect(p).toMatchObject({ name: 'Workout', isRest: false });
    expect(p.exercises).toHaveLength(1);
    await expect(dayProgramRepository.ensure(db, '25.12.2026', { name: 'X' })).rejects.toThrow();
    db.close();
  });
});

describe('month grid', () => {
  it('starts weeks on Monday', () => {
    const cells = monthCells(2026, 11); // December 2026 starts on a Tuesday
    expect(cells.slice(0, 2)).toEqual([null, 1]);
    expect(cells.length % 7).toBe(0);
    expect(cells.filter((c) => c !== null)).toHaveLength(31);
  });
});
