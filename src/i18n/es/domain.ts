import type { Translation } from '../en';

/** Text produced by domain logic: progression explanations, workout summaries, PRs, notifications. */
export const progression: Translation['progression'] = {
  noHistory: 'Aún no hay sesiones registradas. Elige un peso que puedas levantar {{repMin}}–{{repMax}} reps con buena técnica.',
  topRangeHighEffort:
    'Llegaste al tope de tu rango de reps, pero con un esfuerzo casi máximo. Repite este peso hasta que se sienta más manejable.',
  topRange: 'La última vez llegaste al tope de tu rango de reps en todas las series.',
  topRangeAssisted: 'La última vez llegaste al tope de tu rango de reps en todas las series. Prueba con un poco menos de asistencia.',
  twoSessionsBelow: 'Dos sesiones seguidas casi siempre por debajo de tu rango con este peso. Bajar un poco puede ayudarte a volver al rango.',
  belowRange: 'La mayoría de las series quedaron por debajo de tu rango de reps. Repite este peso e intenta mantenerte en el rango.',
  fewerReps: 'Hiciste menos reps totales que en la sesión anterior con este peso. Repítelo en lugar de subir el peso.',
  fewerSets: 'Completaste {{done}} de {{target}} series planificadas con este peso. Repítelo e intenta completar todas.',
  addReps: 'Mantén el mismo peso e intenta sumar una rep a tus series antes de subir el peso.',
};

export const summary: Translation['summary'] = {
  setsAcross: '{{sets}} en {{exercises}}',
  inMinutes: 'en {{minutes}} min',
  volumeSame: 'Volumen similar al de la última vez.',
  volumeUp: 'Volumen {{pct}}% más que la última vez.',
  volumeDown: 'Volumen {{pct}}% menos que la última vez.',
  prs: { one: '{{count}} récord personal.', other: '{{count}} récords personales.' },
};

export const notifications: Translation['notifications'] = {
  channelReminders: 'Recordatorios',
  channelRest: 'Temporizador de descanso',
  trainingDayTitle: 'Día de entrenamiento',
  trainingDayBody: '{{name}} está planificado para hoy.',
  weighInTitle: 'Pesaje',
  weighInBody: 'Registra tu peso corporal si quieres seguir la tendencia.',
  foodLogTitle: 'Diario de comidas',
  foodLogBody: 'Un recordatorio rápido para registrar las comidas de hoy, si las sigues.',
  restTitle: 'Descanso terminado',
  restBody: 'Listo para la siguiente serie.',
};

export const defaults: Translation['defaults'] = {
  workoutName: 'Entrenamiento',
  planName: 'Mi plan',
  dayName: 'Día {{n}}',
  copySuffix: '{{name}} (copia)',
};
