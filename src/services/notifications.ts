import { translate } from '../i18n';
import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import { Platform } from 'react-native';

/**
 * Local notifications only — no push, no server. Everything is opt-in:
 * we only ask for permission when the user turns a reminder on.
 */

let configured = false;

export function configureNotifications() {
  if (configured) return;
  configured = true;
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
  if (Platform.OS === 'android') {
    Notifications.setNotificationChannelAsync('reminders', {
      name: translate('notifications.channelReminders'),
      importance: AndroidImportance.DEFAULT,
    }).catch(() => {});
    Notifications.setNotificationChannelAsync('rest-timer', {
      name: translate('notifications.channelRest'),
      importance: AndroidImportance.HIGH,
    }).catch(() => {});
  }
}

export async function hasPermission(): Promise<boolean> {
  try {
    const p = await Notifications.getPermissionsAsync();
    return p.granted;
  } catch {
    return false;
  }
}

export async function requestPermission(): Promise<boolean> {
  try {
    const p = await Notifications.requestPermissionsAsync();
    return p.granted;
  } catch {
    return false;
  }
}

export type ReminderKind = 'workout' | 'weigh_in' | 'nutrition';

export interface ReminderSettings {
  workout: { enabled: boolean; hour: number; minute: number };
  weighIn: { enabled: boolean; hour: number; minute: number; /** 0 = Monday … 6 = Sunday, or null = daily */ weekday: number | null };
  nutrition: { enabled: boolean; hour: number; minute: number };
}

export const DEFAULT_REMINDERS: ReminderSettings = {
  workout: { enabled: false, hour: 18, minute: 0 },
  weighIn: { enabled: false, hour: 8, minute: 0, weekday: null },
  nutrition: { enabled: false, hour: 20, minute: 0 },
};

/** Our 0 = Monday → Expo's 1 = Sunday … 7 = Saturday. */
const toExpoWeekday = (mondayBased: number) => ((mondayBased + 1) % 7) + 1;

/**
 * Re-creates all reminder notifications from settings. Neutral, non-guilt
 * wording — reminders inform, they don't pressure.
 */
export async function scheduleReminders(settings: ReminderSettings, trainingWeekdays: { weekday: number; name: string }[]) {
  const all = await Notifications.getAllScheduledNotificationsAsync();
  await Promise.all(
    all.filter((n) => n.content.data?.kind === 'reminder').map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier)),
  );

  const channelId = 'reminders';
  if (settings.workout.enabled) {
    for (const d of trainingWeekdays) {
      await Notifications.scheduleNotificationAsync({
        content: { title: translate('notifications.trainingDayTitle'), body: translate('notifications.trainingDayBody', { name: d.name }), data: { kind: 'reminder', type: 'workout' } },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
          weekday: toExpoWeekday(d.weekday),
          hour: settings.workout.hour,
          minute: settings.workout.minute,
          channelId,
        },
      });
    }
  }
  if (settings.weighIn.enabled) {
    const content = { title: translate('notifications.weighInTitle'), body: translate('notifications.weighInBody'), data: { kind: 'reminder', type: 'weigh_in' } };
    await Notifications.scheduleNotificationAsync({
      content,
      trigger:
        settings.weighIn.weekday === null
          ? { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: settings.weighIn.hour, minute: settings.weighIn.minute, channelId }
          : {
              type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
              weekday: toExpoWeekday(settings.weighIn.weekday),
              hour: settings.weighIn.hour,
              minute: settings.weighIn.minute,
              channelId,
            },
    });
  }
  if (settings.nutrition.enabled) {
    await Notifications.scheduleNotificationAsync({
      content: { title: translate('notifications.foodLogTitle'), body: translate('notifications.foodLogBody'), data: { kind: 'reminder', type: 'nutrition' } },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: settings.nutrition.hour, minute: settings.nutrition.minute, channelId },
    });
  }
}

let restNotificationId: string | null = null;

/** Schedules a "rest over" alert for when the app is backgrounded — only if permission already exists. */
export async function scheduleRestEnd(seconds: number) {
  await cancelRestEnd();
  if (seconds <= 0 || !(await hasPermission())) return;
  try {
    restNotificationId = await Notifications.scheduleNotificationAsync({
      content: { title: translate('notifications.restTitle'), body: translate('notifications.restBody'), data: { kind: 'rest' } },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: Math.max(1, Math.round(seconds)), channelId: 'rest-timer' },
    });
  } catch {
    restNotificationId = null;
  }
}

export async function cancelRestEnd() {
  if (!restNotificationId) return;
  const id = restNotificationId;
  restNotificationId = null;
  await Notifications.cancelScheduledNotificationAsync(id).catch(() => {});
}
