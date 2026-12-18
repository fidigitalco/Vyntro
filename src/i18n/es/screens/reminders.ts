import type { Translation } from '../../en';

/** Reminders settings screen. */
export const reminders: Translation['reminders'] = {
  time: 'Hora',
  title: 'Recordatorios',
  subtitle: 'Todos opcionales. Solo notificaciones locales.',
  hour: 'Hora',
  minute: 'Minuto',
  workouts: {
    section: 'Entrenamientos',
    title: 'Recordatorio de entrenamiento',
    description: 'Los días en que tu plan actual tiene una sesión.',
  },
  weighIn: {
    section: 'Pesaje',
    title: 'Recordatorio de pesaje',
    description: 'A diario, o una vez por semana el día que elijas.',
    daily: 'Diario',
  },
  nutrition: {
    section: 'Nutrición',
    title: 'Recordatorio del diario de comidas',
    description: 'Un aviso diario para registrar tus comidas, si las sigues.',
  },
  footer:
    'Los recordatorios son informativos y fáciles de desactivar. El temporizador de descanso también puede avisarte cuando la app está en segundo plano, una vez que permitas las notificaciones.',
  permission: {
    title: 'Las notificaciones están desactivadas',
    message: 'Permite las notificaciones de FitFour en Ajustes para usar los recordatorios.',
  },
};
