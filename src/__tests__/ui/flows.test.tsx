import { usePrefsStore } from '../../state/prefsStore';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';
import Onboarding from '../../app/onboarding';
import AddFood from '../../app/food/add';
import ActiveWorkout from '../../app/workout/index';
import ExerciseLibrary from '../../app/exercises/index';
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

    // Targets prefilled from the estimate: 80 kg × 1.8 g = 145 g protein; 3 days → 1780 × 1.375 × 1.1 ≈ 2700 kcal.
    expect(screen.getByLabelText('Protein').props.value).toBe('145');
    expect(screen.getByLabelText('Calories to eat per day (optional)').props.value).toBe('2700');

    await fireEvent.press(screen.getByLabelText('Finish'));

    await waitFor(() => expect(router.replace).toHaveBeenCalledWith('/today'));
    const p = await profileRepository.get(db);
    expect(p).toMatchObject({ goal: 'build_muscle', experience: 'beginner', proteinTargetG: 145, calorieTarget: 2700, focusAreas: [] });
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
    expect(await screen.findByText('Rest')).toBeTruthy();

    autoPressAlert('Finish');
    await fireEvent.press(screen.getByLabelText('Finish'));
    await waitFor(() => expect(router.replace).toHaveBeenCalledWith({ pathname: '/workout/[id]', params: { id: wid, fresh: '1' } }));
    const done = await workoutRepository.get(db, wid);
    expect(done!.workout.status).toBe('completed');
    expect(done!.exercises).toHaveLength(1);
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
