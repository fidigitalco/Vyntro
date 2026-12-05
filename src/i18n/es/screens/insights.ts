import type { Translation } from '../../en';

export const insights: Translation['insights'] = {
  title: 'Observaciones',
  subtitle: 'Basado en tus propios datos registrados.',
  weekTargetMet: {
    one: 'Completaste {{count}} entrenamiento esta semana — alcanzaste tu objetivo semanal.',
    other: 'Completaste {{count}} entrenamientos esta semana — alcanzaste tu objetivo semanal.',
  },
  weekBehind: '{{done}} de {{target}} entrenamientos planificados hechos esta semana.',
  manyTrainingDays: 'Entrenaste {{count}} de los últimos 7 días. Los días de descanso planificados forman parte de la mayoría de los programas.',
  proteinBelow: {
    one: 'La proteína estuvo por debajo de tu objetivo en el último {{count}} día registrado.',
    other: 'La proteína estuvo por debajo de tu objetivo en los últimos {{count}} días registrados.',
  },
  proteinMet: {
    one: 'Alcanzaste tu objetivo de proteína en el último {{count}} día registrado.',
    other: 'Alcanzaste tu objetivo de proteína en cada uno de los últimos {{count}} días registrados.',
  },
  lowVolume: 'Registraste menos series directas para {{muscle}} esta semana ({{sets}}).',
  strengthUp: '{{exercise}}: 1RM estimado subió {{pct}}% en {{weeks}} semanas.',
  stalled: '{{exercise}}: mismo peso máximo en 3 sesiones. La sugerencia de próximo objetivo muestra cómo seguir progresando.',
  weightChange: 'Peso corporal {{change}} en {{days}} días.',
  weightStable: 'Peso corporal estable en {{days}} días.',
  empty: 'Registra algunos entrenamientos y comidas — las observaciones aparecen cuando hay suficientes datos.',
  openReport: 'Abrir informe semanal',
};
