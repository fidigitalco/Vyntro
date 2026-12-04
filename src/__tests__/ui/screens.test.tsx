import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';
import Intro from '../../app/intro';
import MySummary from '../../app/me';
import DayProgramEditor from '../../app/program/[day]';
import Train from '../../app/(tabs)/train';
import { PLAN_TEMPLATES } from '../../data/templates';
import { localDay } from '../../lib/dates';
import { dayProgramRepository } from '../../repositories/dayProgramRepository';
import { foodRepository } from '../../repositories/foodRepository';
import { planRepository } from '../../repositories/planRepository';
import { profileRepository } from '../../repositories/profileRepository';
import { settingsRepository } from '../../repositories/settingsRepository';
import { INTRO_SEEN_KEY, useAuthStore } from '../../state/authStore';
import { useProfileStore } from '../../state/profileStore';
import { baseProfile, freshDb } from './testUtils';

jest.setTimeout(30000);
const setParams = (p: object) => ((globalThis as unknown as { __params?: object }).__params = p);

beforeEach(() => {
  jest.clearAllMocks();
  setParams({});
});

describe('Train tab (calendar)', () => {
  it('shows an empty day with "Write a program", and recommends a plan when there is none', async () => {
    const db = await freshDb();
    const profile = await profileRepository.save(db, baseProfile);
    useProfileStore.setState({ status: 'ready', profile });
    await render(<Train />);
    expect(await screen.findByText('No program for this day')).toBeTruthy();
    expect(await screen.findByText('Recommended for you')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Write a program'));
    expect(router.push).toHaveBeenCalledWith({ pathname: '/program/[day]', params: { day: localDay() } });
    db.close();
  });

  it("shows today's own program with an explicit start button", async () => {
    const db = await freshDb();
    const profile = await profileRepository.save(db, baseProfile);
    useProfileStore.setState({ status: 'ready', profile });
    await dayProgramRepository.addExercise(db, localDay(), 'bench_press', { targetSets: 3, repMin: 8, repMax: 12, restSeconds: 90 }, 'Push');
    await render(<Train />);
    expect(await screen.findByText('Barbell Bench Press')).toBeTruthy();
    expect(screen.getByText('Your program for this day')).toBeTruthy();
    expect(screen.getByLabelText('Start this workout')).toBeTruthy();
    db.close();
  });
});

describe('Day program editor', () => {
  it('copies a plan day into the date and never starts a workout', async () => {
    const db = await freshDb();
    const planId = await planRepository.createFromTemplate(db, PLAN_TEMPLATES.find((t) => t.id === 'fb3')!);
    await planRepository.setActivePlanId(db, planId);
    const plan = (await planRepository.get(db, planId))!;
    setParams({ day: '2026-12-20' });
    await render(<DayProgramEditor />);
    await fireEvent.press(await screen.findByLabelText(`Copy “${plan.days[0].name}”`));
    await waitFor(async () => expect((await dayProgramRepository.get(db, '2026-12-20'))?.exercises.length).toBe(plan.days[0].exercises.length));
    expect(router.push).not.toHaveBeenCalledWith('/workout');
    db.close();
  });
});

describe('My summary', () => {
  it("shows today's intake against targets", async () => {
    const db = await freshDb();
    const profile = await profileRepository.save(db, { ...baseProfile, name: 'Aysel' });
    useProfileStore.setState({ status: 'ready', profile });
    await foodRepository.addEntry(db, {
      day: localDay(),
      meal: 'lunch',
      foodId: null,
      name: 'Plov',
      servings: 1,
      perServing: { calories: 700, proteinG: 25, carbsG: 90, fatG: 25 },
    });
    await render(<MySummary />);
    expect(await screen.findByText('700 / 2800 kcal')).toBeTruthy();
    expect(screen.getByText('25 / 145 g')).toBeTruthy();
    expect(screen.getByText('120 g protein left to reach your target.')).toBeTruthy();
    db.close();
  });
});

describe('Intro tour', () => {
  it('ends with sign-in and remembers it was seen', async () => {
    const db = await freshDb();
    await render(<Intro />);
    await fireEvent.press(screen.getByLabelText('Skip'));
    await fireEvent.press(await screen.findByLabelText('Sign in or create account'));
    await waitFor(() => expect(router.replace).toHaveBeenCalledWith('/'));
    expect(await settingsRepository.get(db, INTRO_SEEN_KEY, false)).toBe(true);
    expect(useAuthStore.getState().introSeen).toBe(true);
    db.close();
  });
});
