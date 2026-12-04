/**
 * @jest-environment node
 */
import { EXERCISE_SEED } from '../../data/exercises';
import { PLAN_TEMPLATES } from '../../data/templates';
import { suggestNext } from '../../domain/progression';
import { planRepository } from '../../repositories/planRepository';
import { workoutRepository } from '../../repositories/workoutRepository';
import { exerciseRepository } from '../../repositories/exerciseRepository';
import { migrate } from '../migrations';
import { createTestDb } from './nodeSqliteDb';

// eslint-disable-next-line @typescript-eslint/no-require-imports -- jest.mock factories can't use imports
jest.mock('expo-crypto', () => ({ randomUUID: () => require('node:crypto').randomUUID() }));

async function setup() {
  const db = createTestDb();
  await migrate(db);
  return db;
}

/** Logs a full session of the first exercise of a plan day with given reps. */
async function logSession(db: Awaited<ReturnType<typeof setup>>, dayId: string, weightKg: number, reps: number[]) {
  const wid = await workoutRepository.start(db, { planDayId: dayId });
  const w = (await workoutRepository.get(db, wid))!;
  const first = w.exercises[0];
  for (let i = 0; i < first.sets.length; i++) {
    await workoutRepository.updateSet(db, first.sets[i].id, { weightKg, reps: reps[i] ?? 0, completed: i < reps.length });
  }
  await workoutRepository.complete(db, wid);
  return { wid, exerciseId: first.exerciseId };
}

describe('seed data', () => {
  it('seeds the exercise library and every template references a real exercise', async () => {
    const db = await setup();
    const all = await exerciseRepository.list(db);
    expect(all.length).toBe(EXERCISE_SEED.length);
    const ids = new Set(all.map((e) => e.id));
    for (const t of PLAN_TEMPLATES) for (const d of t.days) for (const e of d.exercises) expect(ids.has(e.exerciseId)).toBe(true);
    db.close();
  });

  it('offers starter plans for 2, 3, 4 and 5 days', () => {
    const counts = new Set(PLAN_TEMPLATES.map((t) => t.days.length));
    for (const n of [2, 3, 4, 5]) expect(counts.has(n)).toBe(true);
  });

  it('re-running migrate does not duplicate the library', async () => {
    const db = await setup();
    await migrate(db);
    expect((await exerciseRepository.list(db)).length).toBe(EXERCISE_SEED.length);
    db.close();
  });

  it('filters by muscle and search', async () => {
    const db = await setup();
    const chest = await exerciseRepository.list(db, { muscle: 'chest' });
    expect(chest.every((e) => e.primaryMuscle === 'chest')).toBe(true);
    const bench = await exerciseRepository.list(db, { search: 'bench' });
    expect(bench.some((e) => e.id === 'bench_press')).toBe(true);
    db.close();
  });
});

describe('plans', () => {
  it('creates a plan from a template with spread-out weekdays', async () => {
    const db = await setup();
    const t = PLAN_TEMPLATES.find((x) => x.id === 'fb3')!;
    const id = await planRepository.createFromTemplate(db, t);
    const plan = (await planRepository.get(db, id))!;
    expect(plan.days.map((d) => d.weekday)).toEqual([0, 2, 4]);
    expect(plan.days[0].exercises[0].exercise.id).toBe('back_squat');
    db.close();
  });

  it('moving a session to an occupied weekday unschedules the other day', async () => {
    const db = await setup();
    const id = await planRepository.createFromTemplate(db, PLAN_TEMPLATES.find((x) => x.id === 'fb3')!);
    const plan = (await planRepository.get(db, id))!;
    await planRepository.setDayWeekday(db, plan.days[0].id, 2);
    const after = (await planRepository.get(db, id))!;
    expect(after.days.map((d) => d.weekday)).toEqual([2, null, 4]);
    db.close();
  });

  it('duplicates, renames, reorders and deletes plans', async () => {
    const db = await setup();
    const a = await planRepository.createFromTemplate(db, PLAN_TEMPLATES[0]);
    const b = await planRepository.duplicate(db, a);
    await planRepository.rename(db, b, 'My copy');
    await planRepository.movePlan(db, b, -1);
    expect((await planRepository.list(db)).map((p) => p.name)).toEqual(['My copy', 'Full Body · 2 days']);
    const copy = (await planRepository.get(db, b))!;
    expect(copy.days.length).toBe(PLAN_TEMPLATES[0].days.length);
    await planRepository.remove(db, a);
    expect(await planRepository.count(db)).toBe(1);
    db.close();
  });

  it('validates exercise targets', async () => {
    const db = await setup();
    const id = await planRepository.createBlank(db, 'Custom');
    const day = (await planRepository.get(db, id))!.days[0];
    await expect(planRepository.addExercise(db, day.id, 'bench_press', { targetSets: 3, repMin: 12, repMax: 8, restSeconds: 90 })).rejects.toThrow();
    await planRepository.addExercise(db, day.id, 'bench_press', { targetSets: 3, repMin: 8, repMax: 12, restSeconds: 90 });
    await planRepository.addExercise(db, day.id, 'db_row', { targetSets: 3, repMin: 8, repMax: 12, restSeconds: 90 });
    const pe = (await planRepository.get(db, id))!.days[0].exercises;
    await planRepository.moveExercise(db, pe[1].id, -1);
    expect((await planRepository.get(db, id))!.days[0].exercises.map((e) => e.exerciseId)).toEqual(['db_row', 'bench_press']);
    db.close();
  });
});

describe('workout logging', () => {
  it('starts from a plan day with prefilled sets and persists edits immediately', async () => {
    const db = await setup();
    const planId = await planRepository.createFromTemplate(db, PLAN_TEMPLATES.find((x) => x.id === 'fb3')!);
    const day = (await planRepository.get(db, planId))!.days[0];
    const wid = await workoutRepository.start(db, { planDayId: day.id });

    expect(await workoutRepository.getActiveId(db)).toBe(wid);
    await expect(workoutRepository.start(db, {})).rejects.toThrow(/already in progress/);

    const w = (await workoutRepository.get(db, wid))!;
    expect(w.exercises.length).toBe(day.exercises.length);
    expect(w.exercises[0].sets.length).toBe(day.exercises[0].targetSets);

    // Simulate an app restart: a fresh read sees the edit.
    await workoutRepository.updateSet(db, w.exercises[0].sets[0].id, { weightKg: 60, reps: 10, rpe: 8, completed: true });
    const reread = (await workoutRepository.get(db, wid))!;
    expect(reread.exercises[0].sets[0]).toMatchObject({ weightKg: 60, reps: 10, rpe: 8, completed: true });
    db.close();
  });

  it('adds, deletes and reindexes sets; validates input', async () => {
    const db = await setup();
    const wid = await workoutRepository.start(db, { name: 'Quick' });
    await workoutRepository.addExercise(db, wid, 'bench_press');
    let w = (await workoutRepository.get(db, wid))!;
    const we = w.exercises[0];
    await workoutRepository.updateSet(db, we.sets[0].id, { weightKg: 50 });
    await workoutRepository.addSet(db, we.id);
    w = (await workoutRepository.get(db, wid))!;
    expect(w.exercises[0].sets.length).toBe(4);
    await workoutRepository.deleteSet(db, w.exercises[0].sets[1].id);
    w = (await workoutRepository.get(db, wid))!;
    expect(w.exercises[0].sets.map((s) => s.setIndex)).toEqual([0, 1, 2]);
    await expect(workoutRepository.updateSet(db, we.sets[0].id, { reps: -1 })).rejects.toThrow();
    await expect(workoutRepository.updateSet(db, we.sets[0].id, { rpe: 11 })).rejects.toThrow();
    db.close();
  });

  it('finishing keeps only completed sets and refuses an empty workout', async () => {
    const db = await setup();
    const wid = await workoutRepository.start(db, { name: 'Quick' });
    await workoutRepository.addExercise(db, wid, 'bench_press');
    await workoutRepository.addExercise(db, wid, 'db_row');
    await expect(workoutRepository.complete(db, wid)).rejects.toThrow(/No sets/);
    const w = (await workoutRepository.get(db, wid))!;
    await workoutRepository.updateSet(db, w.exercises[0].sets[0].id, { weightKg: 60, reps: 8, completed: true });
    await workoutRepository.complete(db, wid);
    const done = (await workoutRepository.get(db, wid))!;
    expect(done.workout.status).toBe('completed');
    expect(done.exercises.length).toBe(1);
    expect(done.exercises[0].sets.length).toBe(1);
    expect(await workoutRepository.getActiveId(db)).toBeNull();
    const hist = await workoutRepository.history(db);
    expect(hist[0]).toMatchObject({ workingSets: 1, exerciseCount: 1, volumeKg: 480 });
    db.close();
  });

  it('feeds real history into the progression engine and prefills the last weight', async () => {
    const db = await setup();
    const planId = await planRepository.createFromTemplate(db, PLAN_TEMPLATES.find((x) => x.id === 'fb3')!);
    const day = (await planRepository.get(db, planId))!.days[0]; // squat 3 x 6–10
    const { exerciseId } = await logSession(db, day.id, 80, [10, 10, 10]);

    const sessions = await workoutRepository.exerciseSessions(db, exerciseId);
    expect(sessions.length).toBe(1);
    const s = suggestNext({ target: { sets: 3, repMin: 6, repMax: 10 }, loadType: 'weighted', incrementKg: 2.5, history: sessions });
    expect(s.kind).toBe('increase_load');
    expect(s.weightKg).toBe(82.5);

    // Next session prefills the last working weight — not the suggestion (never auto-increase).
    const wid = await workoutRepository.start(db, { planDayId: day.id });
    const w = (await workoutRepository.get(db, wid))!;
    expect(w.exercises[0].sets[0].weightKg).toBe(80);
    db.close();
  });

  it('computes bests before a date and finds the previous comparable session', async () => {
    const db = await setup();
    const planId = await planRepository.createFromTemplate(db, PLAN_TEMPLATES.find((x) => x.id === 'fb3')!);
    const day = (await planRepository.get(db, planId))!.days[0];
    const first = await logSession(db, day.id, 80, [8, 8, 8]);
    const second = await logSession(db, day.id, 85, [6, 6, 6]);
    const w2 = (await workoutRepository.get(db, second.wid))!;
    const prev = await workoutRepository.previousComparable(db, w2.workout);
    expect(prev?.workout.id).toBe(first.wid);
    const bests = await workoutRepository.bestsBefore(db, [first.exerciseId], w2.workout.startedAt);
    expect(bests.get(first.exerciseId)?.heaviestKg).toBe(80);
    db.close();
  });

  it('deleting a plan keeps workout history', async () => {
    const db = await setup();
    const planId = await planRepository.createFromTemplate(db, PLAN_TEMPLATES[0]);
    const day = (await planRepository.get(db, planId))!.days[0];
    const { wid } = await logSession(db, day.id, 60, [8, 8, 8]);
    await planRepository.remove(db, planId);
    const w = await workoutRepository.get(db, wid);
    expect(w?.workout.planDayId).toBeNull();
    expect(w?.exercises.length).toBe(1);
    db.close();
  });
});
