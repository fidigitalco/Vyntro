import { usePrefsStore } from '../../state/prefsStore';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';
import Onboarding from '../../app/onboarding';
import AddFood from '../../app/food/add';
import EditFood from '../../app/food/edit';
import ActiveWorkout from '../../app/workout/index';
import ExerciseLibrary from '../../app/exercises/index';
import NewExercise from '../../app/exercises/new';
import { exerciseRepository } from '../../repositories/exerciseRepository';
import { clearDeviceData, resetDevice } from '../../lib/resetDevice';
import { checkDeviceOwner, ACCOUNT_OWNER_KEY } from '../../state/authStore';
import { settingsRepository } from '../../repositories/settingsRepository';
import { dayProgramRepository } from '../../repositories/dayProgramRepository';
import { PLAN_TEMPLATES } from '../../data/templates';
import { foodRepository } from '../../repositories/foodRepository';
import { planRepository } from '../../repositories/planRepository';
import { profileRepository } from '../../repositories/profileRepository';
import { workoutRepository } from '../../repositories/workoutRepository';
import { useProfileStore } from '../../state/profileStore';
import { autoPressAlert, baseProfile, freshDb } from './testUtils';

jest.setTimeout(30000);

const setParams = (p: object) => ((globalThis as unknown as { __params?: object }).__params = p);

beforeEach(() => {
  jest.clearAllMocks();
  jest.restoreAllMocks();
  setParams({});
  useProfileStore.setState({ status: 'ready', profile: null, latestWeight: null, error: null });
});

describe('onboarding', () => {
  it('collects profile details, estimates targets and saves a local profile', async () => {
    const db = await freshDb();
    await render(<Onboarding />);

    // New users: goal → body → experience → days & equipment → targets (focus is set later in Profile).
    await fireEvent.press(screen.getByLabelText(/^Build muscle/));
    await fireEvent.press(screen.getByLabelText('Continue'));

    // The name is required.
    expect(screen.getByLabelText('Continue')).toBeDisabled();
    await fireEvent.changeText(screen.getByLabelText('Name'), 'Fuad');
    await fireEvent.changeText(screen.getByLabelText('Age'), '30');
    await fireEvent.changeText(screen.getByLabelText('Height'), '180');
    await fireEvent.changeText(screen.getByLabelText('Current weight'), '80');
    await fireEvent.press(screen.getByLabelText('Male'));
    await fireEvent.press(screen.getByLabelText('Continue'));

    await fireEvent.press(screen.getByLabelText(/^Beginner/));
    await fireEvent.press(screen.getByLabelText('Continue'));
    // Equipment needs a choice before continuing.
    expect(screen.getByLabelText('Continue')).toBeDisabled();
    await fireEvent.press(screen.getByLabelText(/^Full gym/));
    await fireEvent.press(screen.getByLabelText('Continue'));

    // Targets prefilled from the estimate: 80 kg × 1.8 g = 145 g protein; 3 days → 1780 × 1.375 + 300 (steady gain) ≈ 2750 kcal.
    expect(screen.getByLabelText('Protein').props.value).toBe('145');
    expect(screen.getByLabelText('Calories to eat per day (optional)').props.value).toBe('2750');

    await fireEvent.press(screen.getByLabelText('Finish'));

    await waitFor(() => expect(router.replace).toHaveBeenCalledWith('/today'));
    const p = await profileRepository.get(db);
    expect(p).toMatchObject({ goal: 'build_muscle', experience: 'beginner', proteinTargetG: 145, name: 'Fuad', calorieTarget: 2750, focusAreas: [], limitations: [], sessionMinutes: null, goalPace: 'moderate' });
    expect(useProfileStore.getState().latestWeight?.weightKg).toBe(80);
    db.close();
  });
});

describe('workout logging', () => {
  it('starts a planned workout, logs a set and finishes it', async () => {
    const db = await freshDb();
    const profile = await profileRepository.save(db, baseProfile);
    useProfileStore.setState({ profile });
    const planId = await planRepository.createFromTemplate(db, PLAN_TEMPLATES.find((t) => t.id === 'fb3')!);
    const day = (await planRepository.get(db, planId))!.days[0];
    const wid = await workoutRepository.start(db, { planDayId: day.id });
    // The RPE column is off by default (Profile → Settings → Show RPE column).
    usePrefsStore.setState({ showRpe: true });

    await render(<ActiveWorkout />);
    await screen.findByText('Barbell Back Squat');

    await fireEvent.changeText(screen.getAllByLabelText('Set 1 weight in kg')[0], '100');
    await fireEvent.changeText(screen.getAllByLabelText('Set 1 reps')[0], '8');
    await fireEvent.changeText(screen.getAllByLabelText('Set 1 RPE, optional, 1 to 10')[0], '8');
    await fireEvent.press(screen.getAllByLabelText('Mark set 1 done')[0]);

    await waitFor(async () => {
      const w = await workoutRepository.get(db, wid);
      expect(w!.exercises[0].sets[0]).toMatchObject({ weightKg: 100, reps: 8, rpe: 8, completed: true });
    });
    // Rest timer started after completing a working set.
    expect(await screen.findByText('Rest until the next set')).toBeTruthy();

    autoPressAlert('Finish');
    await fireEvent.press(screen.getByLabelText('Finish'));
    await waitFor(() => expect(router.replace).toHaveBeenCalledWith({ pathname: '/workout/[id]', params: { id: wid, fresh: '1' } }));
    const done = await workoutRepository.get(db, wid);
    expect(done!.workout.status).toBe('completed');
    expect(done!.exercises).toHaveLength(1);
    db.close();
  });

  it('saves only the sets you did: 2 of 3 done → 2 sets; an unwanted set can be removed before finishing', async () => {
    const db = await freshDb();
    const profile = await profileRepository.save(db, baseProfile);
    useProfileStore.setState({ profile });
    const wid = await workoutRepository.start(db, { name: 'Quick' });
    await workoutRepository.addExercise(db, wid, 'bench_press');
    const w0 = await workoutRepository.get(db, wid);
    while ((await workoutRepository.get(db, wid))!.exercises[0].sets.length < 3) await workoutRepository.addSet(db, w0!.exercises[0].id);

    await render(<ActiveWorkout />);
    await screen.findByText('Barbell Bench Press');
    for (const n of [1, 2]) {
      await fireEvent.changeText(screen.getAllByLabelText(`Set ${n} weight in kg`)[0], '60');
      await fireEvent.changeText(screen.getAllByLabelText(`Set ${n} reps`)[0], '8');
      await fireEvent.press(screen.getAllByLabelText(`Mark set ${n} done`)[0]);
    }
    await waitFor(async () => expect((await workoutRepository.get(db, wid))!.exercises[0].sets.filter((x) => x.completed)).toHaveLength(2));

    // The third set wasn't done: remove it.
    await fireEvent.press(screen.getByLabelText('− Remove set'));
    await waitFor(async () => expect((await workoutRepository.get(db, wid))!.exercises[0].sets).toHaveLength(2));

    autoPressAlert('Finish');
    await fireEvent.press(screen.getByLabelText('Finish'));
    await waitFor(() => expect(router.replace).toHaveBeenCalled());
    const done = await workoutRepository.get(db, wid);
    expect(done!.exercises[0].sets).toHaveLength(2);
    db.close();
  });

  it('with no set done, Finish and Back offer to cancel the workout instead of being stuck', async () => {
    const db = await freshDb();
    const profile = await profileRepository.save(db, baseProfile);
    useProfileStore.setState({ profile });
    const wid = await workoutRepository.start(db, { name: 'Quick' });
    await workoutRepository.addExercise(db, wid, 'bench_press');
    await render(<ActiveWorkout />);
    await screen.findByText('Barbell Bench Press');

    // Back → "Keep for later" leaves it in progress.
    const keep = autoPressAlert('Keep for later');
    await fireEvent.press(screen.getByLabelText('Minimise workout'));
    expect(keep).toHaveBeenCalledWith('Leave the workout?', expect.any(String), expect.any(Array));
    expect(router.back).toHaveBeenCalled();
    expect(await workoutRepository.get(db, wid)).toBeTruthy();
    keep.mockRestore();

    // Finish → "Cancel workout" deletes it.
    const cancel = autoPressAlert('Cancel workout');
    await fireEvent.press(screen.getByLabelText('Finish'));
    expect(cancel).toHaveBeenCalledWith('No sets done yet', expect.any(String), expect.any(Array));
    await waitFor(async () => expect(await workoutRepository.get(db, wid)).toBeNull());
    cancel.mockRestore();
    db.close();
  });

  it('will not mark a set done without reps', async () => {
    const db = await freshDb();
    const profile = await profileRepository.save(db, baseProfile);
    useProfileStore.setState({ profile });
    const wid = await workoutRepository.start(db, { name: 'Quick' });
    await workoutRepository.addExercise(db, wid, 'bench_press');
    const alert = autoPressAlert('OK');

    await render(<ActiveWorkout />);
    await screen.findByText('Barbell Bench Press');
    await fireEvent.press(screen.getAllByLabelText('Mark set 1 done')[0]);
    expect(alert).toHaveBeenCalledWith('Add reps', expect.any(String));
    const w = await workoutRepository.get(db, wid);
    expect(w!.exercises[0].sets[0].completed).toBe(false);
    db.close();
  });
});

describe('nutrition', () => {
  it('adds a new food by name with optional nutrition to the chosen meal', async () => {
    const db = await freshDb();
    setParams({ meal: 'lunch', day: '2026-11-27' });
    await render(<AddFood />);

    await fireEvent.changeText(screen.getByLabelText('Search my foods'), 'Protein shake');
    await fireEvent.press(await screen.findByText('Add “Protein shake” as a new food'));
    await fireEvent.changeText(screen.getByLabelText('Calories'), '150');
    await fireEvent.changeText(screen.getByLabelText('Protein'), '30');
    await fireEvent.press(screen.getByLabelText('Add to diary'));

    await waitFor(() => expect(router.back).toHaveBeenCalled());
    const entries = await foodRepository.entriesForDay(db, '2026-11-27');
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({ meal: 'lunch', name: 'Protein shake', calories: 150, proteinG: 30 });
    db.close();
  });

  it('logs a database food by grams and calculates nutrition automatically', async () => {
    const db = await freshDb();
    setParams({ meal: 'dinner', day: '2026-11-27' });
    await render(<AddFood />);

    await fireEvent.changeText(screen.getByLabelText('Search my foods'), 'egg');
    const rows = await screen.findAllByRole('button');
    const egg = rows.find((r) => /egg/i.test(String(r.props.accessibilityLabel)) && !/as a new food/.test(String(r.props.accessibilityLabel)));
    expect(egg).toBeTruthy();
    await fireEvent.press(egg!);
    await fireEvent.press(await screen.findByLabelText('Add to diary'));

    await waitFor(() => expect(router.back).toHaveBeenCalled());
    const [entry] = await foodRepository.entriesForDay(db, '2026-11-27');
    expect(entry.meal).toBe('dinner');
    expect(entry.calories).toBeGreaterThan(0);
    expect(entry.proteinG).toBeGreaterThan(0);
    db.close();
  });
});

describe('nutrition: amounts and unknown values', () => {
  const pickRow = async (pattern: RegExp) => {
    const rows = await screen.findAllByRole('button');
    const row = rows.find((r) => pattern.test(String(r.props.accessibilityLabel)) && !/as a new food/.test(String(r.props.accessibilityLabel)));
    expect(row).toBeTruthy();
    await fireEvent.press(row!);
  };

  it('"3 eggs" logs 150 g with calories and protein from the offline database', async () => {
    const db = await freshDb();
    setParams({ meal: 'breakfast', day: '2026-11-27' });
    await render(<AddFood />);

    await fireEvent.changeText(screen.getByLabelText('Search my foods'), '3 eggs');
    // The row already shows the amount: 150 g · 215 kcal.
    await pickRow(/^Egg, whole.*150 g/);
    expect(await screen.findByText('= 3 × piece')).toBeTruthy();
    await fireEvent.press(await screen.findByLabelText('Add to diary'));

    await waitFor(() => expect(router.back).toHaveBeenCalled());
    const [entry] = await foodRepository.entriesForDay(db, '2026-11-27');
    expect(entry).toMatchObject({ name: 'Egg, whole (boiled or raw)', servings: 1.5 });
    expect(Math.round(entry.calories)).toBe(215);
    expect(entry.proteinG).toBeCloseTo(18.9, 1);
    expect(entry.carbsG).toBeCloseTo(1.05, 0); // 0.7 g per 100 g × 1.5
    expect(entry.fatG).toBeCloseTo(14.3, 1);
    db.close();
  });

  it('never saves an unknown food as 0 kcal', async () => {
    const db = await freshDb();
    setParams({ meal: 'lunch', day: '2026-11-27' });
    await render(<AddFood />);

    await fireEvent.changeText(screen.getByLabelText('Search my foods'), 'Grandma soup');
    await fireEvent.press(await screen.findByText('Add “Grandma soup” as a new food'));
    expect(screen.getByLabelText('Add to diary').props.accessibilityState?.disabled).toBe(true);
    await fireEvent.press(screen.getByLabelText('Add to diary'));
    expect(await foodRepository.entriesForDay(db, '2026-11-27')).toHaveLength(0);

    // Typing a value (even protein only) makes it known.
    await fireEvent.changeText(screen.getByLabelText('Protein'), '10');
    await fireEvent.press(screen.getByLabelText('Add to diary'));
    await waitFor(() => expect(router.back).toHaveBeenCalled());
    const [entry] = await foodRepository.entriesForDay(db, '2026-11-27');
    expect(entry).toMatchObject({ name: 'Grandma soup', calories: 40, proteinG: 10 });
    db.close();
  });

  it('asks for values when a saved food has no nutrition', async () => {
    const db = await freshDb();
    await foodRepository.createFood(db, { name: 'Mystery bar', servingSize: 1, servingUnit: 'serving', calories: 0, proteinG: 0, carbsG: 0, fatG: 0 });
    setParams({ meal: 'snacks', day: '2026-11-27' });
    await render(<AddFood />);

    await fireEvent.changeText(screen.getByLabelText('Search my foods'), 'Mystery');
    await pickRow(/^Mystery bar\. nutrition unknown/);
    expect(await screen.findByText('Enter nutrition values')).toBeTruthy();
    expect(screen.getByLabelText('Add to diary').props.accessibilityState?.disabled).toBe(true);
    db.close();
  });
});

describe('exercise library: write your own', () => {
  it('the top button opens the form with the typed name', async () => {
    const db = await freshDb();
    await render(<ExerciseLibrary />);
    await fireEvent.changeText(screen.getByLabelText('Search'), 'Sled push');
    await fireEvent.press(screen.getByLabelText('+ Write a new exercise'));
    expect(router.push).toHaveBeenCalledWith({ pathname: '/exercises/new', params: { name: 'Sled push' } });
    db.close();
  });

  it('saving a written exercise adds it under its muscle group', async () => {
    const db = await freshDb();
    setParams({ name: 'Sled push' });
    await render(<NewExercise />);
    expect(screen.getByLabelText('Name').props.value).toBe('Sled push');
    await fireEvent.press(screen.getAllByLabelText('Quads')[0]); // main muscle (the second row is secondary muscles)
    await fireEvent.press(screen.getByLabelText('Save exercise'));
    await waitFor(() => expect(router.back).toHaveBeenCalled());
    const quads = await exerciseRepository.list(db, { muscle: 'quads' });
    expect(quads.find((e) => e.name === 'Sled push')).toMatchObject({ isCustom: true, primaryMuscle: 'quads' });
    db.close();
  });
});

describe('my foods', () => {
  it('a new food needs nutrition, then "Save and add to diary" opens it for logging', async () => {
    const db = await freshDb();
    setParams({});
    await render(<EditFood />);
    await fireEvent.changeText(screen.getByLabelText('Name'), 'Chicken');
    expect(screen.getByLabelText('Save and add to diary')).toBeDisabled();
    await fireEvent.changeText(screen.getByLabelText('Protein'), '31');
    await fireEvent.changeText(screen.getByLabelText('Fat'), '3.6');
    await fireEvent.press(screen.getByLabelText('Save and add to diary'));
    await waitFor(() => expect(router.replace).toHaveBeenCalled());
    const [food] = await foodRepository.searchFoods(db, 'Chicken');
    // Calories worked out from the macros: 31 × 4 + 3.6 × 9 ≈ 156.
    expect(food).toMatchObject({ name: 'Chicken', calories: 156, proteinG: 31 });
    expect(router.replace).toHaveBeenCalledWith({ pathname: '/food/add', params: { food: food.id } });
    db.close();
  });
});

describe('exercise picker', () => {
  it('adds several exercises at once to a calendar day program', async () => {
    const db = await freshDb();
    setParams({ pickFor: 'program', targetId: '2026-12-10' });
    await render(<ExerciseLibrary />);

    await fireEvent.changeText(screen.getByLabelText('Search'), 'Barbell Bench Press');
    await fireEvent.press(await screen.findByText('Barbell Bench Press'));
    await fireEvent.changeText(screen.getByLabelText('Search'), 'Barbell Back Squat');
    await fireEvent.press(await screen.findByText('Barbell Back Squat'));
    await fireEvent.press(screen.getByLabelText('Add 2 exercises'));

    await waitFor(() => expect(router.back).toHaveBeenCalled());
    const p = await dayProgramRepository.get(db, '2026-12-10');
    expect(p!.exercises.map((e) => e.exerciseId)).toEqual(['bench_press', 'back_squat']);
    db.close();
  });
  it('offers a typed name that is not in the list as a new exercise, with the chosen category', async () => {
    const db = await freshDb();
    setParams({ pickFor: 'program', targetId: '2026-12-10' });
    await render(<ExerciseLibrary />);

    await fireEvent.press(screen.getByLabelText('Glutes'));
    await fireEvent.changeText(screen.getByLabelText('Search'), 'Sled push');
    await fireEvent.press(await screen.findByText('Add “Sled push” as a new exercise'));
    expect(router.push).toHaveBeenCalledWith({
      pathname: '/exercises/new',
      params: { pickFor: 'program', targetId: '2026-12-10', name: 'Sled push', muscle: 'glutes' },
    });
    db.close();
  });
});

describe('device data and accounts', () => {
  it('deleting the account wipes this device', async () => {
    const db = await freshDb();
    await profileRepository.save(db, baseProfile);
    await resetDevice(db);
    expect(await profileRepository.get(db)).toBeNull();
    expect(useProfileStore.getState().profile).toBeNull();
    db.close();
  });
});

describe('one account per device', () => {
  it('the first account adopts the data; another account must clear it', async () => {
    const db = await freshDb();
    expect(await checkDeviceOwner(db, 'user-a')).toBe('ok');
    expect(await checkDeviceOwner(db, 'user-a')).toBe('ok');
    expect(await checkDeviceOwner(db, 'user-b')).toBe('otherAccount');
    db.close();
  });

  it('"delete all data" keeps the signed-in owner', async () => {
    const db = await freshDb();
    await profileRepository.save(db, baseProfile);
    await checkDeviceOwner(db, 'user-a');
    await clearDeviceData(db);
    expect(await profileRepository.get(db)).toBeNull();
    expect(await settingsRepository.get(db, ACCOUNT_OWNER_KEY, null)).toBe('user-a');
    db.close();
  });
});
