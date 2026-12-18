import type { Translation } from '../../en';

/** Reminders settings screen. */
export const reminders: Translation['reminders'] = {
  time: 'Uhrzeit',
  title: 'Erinnerungen',
  subtitle: 'Alles optional. Nur lokale Benachrichtigungen.',
  hour: 'Stunde',
  minute: 'Minute',
  workouts: {
    section: 'Trainings',
    title: 'Trainingstag-Erinnerung',
    description: 'An Tagen, an denen dein aktueller Plan eine Einheit vorsieht.',
  },
  weighIn: {
    section: 'Wiegen',
    title: 'Wiege-Erinnerung',
    description: 'Täglich oder einmal pro Woche an einem Tag deiner Wahl.',
    daily: 'Täglich',
  },
  nutrition: {
    section: 'Ernährung',
    title: 'Ernährungs-Erinnerung',
    description: 'Ein täglicher Anstoß, deine Mahlzeiten einzutragen, wenn du trackst.',
  },
  footer:
    'Erinnerungen dienen nur zur Info und lassen sich leicht abschalten. Der Pausentimer kann dich auch benachrichtigen, wenn die App im Hintergrund ist, sobald Benachrichtigungen erlaubt sind.',
  permission: {
    title: 'Benachrichtigungen sind aus',
    message: 'Erlaube Benachrichtigungen für FitFour in den Einstellungen, um Erinnerungen zu nutzen.',
  },
};
