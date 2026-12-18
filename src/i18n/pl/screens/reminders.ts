import type { Translation } from '../../en';

/** Reminders settings screen. */
export const reminders: Translation['reminders'] = {
  time: 'Godzina',
  title: 'Przypomnienia',
  subtitle: 'Wszystkie opcjonalne. Tylko lokalne powiadomienia.',
  hour: 'Godzina',
  minute: 'Minuta',
  workouts: {
    section: 'Treningi',
    title: 'Przypomnienie o treningu',
    description: 'W dni, na które Twój plan przewiduje trening.',
  },
  weighIn: {
    section: 'Ważenie',
    title: 'Przypomnienie o ważeniu',
    description: 'Codziennie lub raz w tygodniu w wybrany dzień.',
    daily: 'Codziennie',
  },
  nutrition: {
    section: 'Żywienie',
    title: 'Przypomnienie o dzienniku',
    description: 'Codzienna zachęta do zapisania posiłków, jeśli je śledzisz.',
  },
  footer:
    'Przypomnienia są informacyjne i łatwo je wyłączyć. Po zezwoleniu na powiadomienia timer przerwy może też powiadomić Cię, gdy aplikacja działa w tle.',
  permission: {
    title: 'Powiadomienia są wyłączone',
    message: 'Zezwól na powiadomienia dla FitFour w Ustawieniach, by korzystać z przypomnień.',
  },
};
