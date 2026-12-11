import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';
import Coach from '../../app/coach';
import Intro from '../../app/intro';
import MySummary from '../../app/me';
import DayProgramEditor from '../../app/program/[day]';
import Profile from '../../app/(tabs)/profile';
import Train from '../../app/(tabs)/train';
import { PLAN_TEMPLATES } from '../../data/templates';
import { localDay } from '../../lib/dates';
import { dayProgramRepository } from '../../repositories/dayProgramRepository';
import { coachChatRepository } from '../../repositories/coachChatRepository';
import { foodRepository } from '../../repositories/foodRepository';
import { planRepository } from '../../repositories/planRepository';
import { profileRepository } from '../../repositories/profileRepository';
import { settingsRepository } from '../../repositories/settingsRepository';
import { INTRO_SEEN_KEY, useAuthStore } from '../../state/authStore';
import { useProfileStore } from '../../state/profileStore';
import { baseProfile, freshDb } from './testUtils';

jest.setTimeout(30000);
// The Telegram support link comes from the build's env; each test picks it here.
let mockSupportUrl: string | null = null;
const mockOpenSupport = jest.fn(async () => {});
jest.mock('../../services/support', () => ({
  get TELEGRAM_SUPPORT_URL() {
    return mockSupportUrl;
  },
  openTelegramSupport: () => mockOpenSupport(),
}));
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

describe('AI coach chat', () => {
  it('shows the question as a message and an honest reply when the AI is not connected', async () => {
    const db = await freshDb();
    const profile = await profileRepository.save(db, baseProfile);
    useProfileStore.setState({ status: 'ready', profile });
    await render(<Coach />);
    expect(await screen.findByText(/Ask me anything/)).toBeTruthy();
    await fireEvent.press(screen.getByText('How many times a week should I train?'));
    expect(await screen.findByText('How many times a week should I train?')).toBeTruthy();
    expect(await screen.findByText(/isn't connected in this version/)).toBeTruthy();
    await fireEvent.changeText(screen.getByLabelText('Ask the AI coach'), 'Is creatine safe?');
    await fireEvent.press(screen.getByLabelText('Ask'));
    expect(await screen.findByText('Is creatine safe?')).toBeTruthy();
    db.close();
  });

  const speech = () => (globalThis as unknown as { __speech: { emit(name: string, e?: unknown): void } }).__speech;

  it('dictates into the message box with ✓, and X throws the words away', async () => {
    const db = await freshDb();
    const profile = await profileRepository.save(db, baseProfile);
    useProfileStore.setState({ status: 'ready', profile });
    await render(<Coach />);
    // Dictate, then cancel with X: nothing is kept.
    await fireEvent.press(await screen.findByLabelText('Speak'));
    expect(await screen.findByText('Listening… speak now')).toBeTruthy();
    await act(() => speech().emit('result', { results: [{ transcript: 'throw this away' }] }));
    expect(screen.getByText('throw this away')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Cancel'));
    expect(screen.queryByText('throw this away')).toBeNull();
    expect(screen.getByLabelText('Ask the AI coach').props.value).toBe('');
    // Dictate, then ✓: the words land in the box to check before sending.
    await fireEvent.press(screen.getByLabelText('Speak'));
    await act(() => speech().emit('result', { results: [{ transcript: 'How much protein do I need?' }] }));
    await fireEvent.press(screen.getByLabelText('Done'));
    await waitFor(() => expect(screen.getByLabelText('Ask the AI coach').props.value).toBe('How much protein do I need?'));
    db.close();
  });

  it('keeps chats in the history and opens them again', async () => {
    const db = await freshDb();
    const profile = await profileRepository.save(db, baseProfile);
    useProfileStore.setState({ status: 'ready', profile });
    await render(<Coach />);
    await fireEvent.press(await screen.findByText("Why isn't my weight changing?"));
    await waitFor(async () => expect((await coachChatRepository.list(db)).length).toBe(1));
    await fireEvent.press(screen.getByLabelText('New chat'));
    expect(screen.queryByText(/isn't connected in this version/)).toBeNull();
    await fireEvent.press(screen.getByLabelText('Chat history'));
    await fireEvent.press(await screen.findByText("Why isn't my weight changing?"));
    expect(await screen.findByText(/isn't connected in this version/)).toBeTruthy();
    db.close();
  });
});

describe('Profile without an account', () => {
  it('still offers deleting everything, but no log out', async () => {
    const db = await freshDb();
    const profile = await profileRepository.save(db, baseProfile);
    useProfileStore.setState({ status: 'ready', profile });
    useAuthStore.setState({ status: 'unavailable', user: null });
    await render(<Profile />);
    expect(await screen.findByText('Delete account')).toBeTruthy();
    expect(screen.queryByText('Log out')).toBeNull();
    db.close();
  });

  it('hides Telegram support when no bot is configured', async () => {
    mockSupportUrl = null;
    const db = await freshDb();
    const profile = await profileRepository.save(db, baseProfile);
    useProfileStore.setState({ status: 'ready', profile });
    await render(<Profile />);
    expect(await screen.findByText('Contact us')).toBeTruthy();
    expect(screen.queryByText('Telegram support')).toBeNull();
    db.close();
  });

  it('shows Telegram support under About and opens the bot', async () => {
    mockSupportUrl = 'https://t.me/x_bot?start=vyntro';
    const db = await freshDb();
    const profile = await profileRepository.save(db, baseProfile);
    useProfileStore.setState({ status: 'ready', profile });
    await render(<Profile />);
    fireEvent.press(await screen.findByText('Telegram support'));
    expect(mockOpenSupport).toHaveBeenCalledTimes(1);
    mockSupportUrl = null;
    db.close();
  });
});
