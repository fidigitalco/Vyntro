import type { Translation } from '../../en';

/** Reminders settings screen. */
export const reminders: Translation['reminders'] = {
  time: 'Ora',
  title: 'Promemoria',
  subtitle: 'Tutti facoltativi. Solo notifiche locali.',
  hour: 'Ora',
  minute: 'Minuti',
  workouts: {
    section: 'Allenamenti',
    title: 'Promemoria giorno di allenamento',
    description: 'Nei giorni in cui il tuo piano attuale prevede una sessione.',
  },
  weighIn: {
    section: 'Pesata',
    title: 'Promemoria pesata',
    description: 'Ogni giorno, o una volta a settimana nel giorno che scegli.',
    daily: 'Ogni giorno',
  },
  nutrition: {
    section: 'Alimentazione',
    title: 'Promemoria diario alimentare',
    description: 'Un piccolo promemoria quotidiano per registrare i pasti, se li stai tracciando.',
  },
  footer:
    'I promemoria sono informativi e facili da disattivare. Il timer di recupero può avvisarti anche quando l’app è in background, una volta consentite le notifiche.',
  permission: {
    title: 'Le notifiche sono disattivate',
    message: 'Consenti le notifiche per FitFour nelle Impostazioni per usare i promemoria.',
  },
};
