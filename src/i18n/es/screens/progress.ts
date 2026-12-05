import type { Translation } from '../../en';

export const progress: Translation['progress'] = {
  title: 'Progreso',
  consistency: {
    title: 'Constancia',
    subtitle: 'Entrenamientos completados por semana · objetivo {{target}}',
    emptyTitle: 'Aún no hay entrenamientos',
    emptyBody: 'Tu constancia semanal aparecerá después de tu primer entrenamiento completado.',
    workoutsChart: 'Entrenamientos por semana en las últimas 8 semanas',
    setsLabel: 'Series efectivas por semana',
    setsChart: 'Series efectivas por semana en las últimas 8 semanas',
  },
  balance: {
    title: 'Equilibrio de entrenamiento',
    subtitle: 'Series directas por grupo muscular esta semana',
    empty: 'Aún no hay series registradas esta semana.',
    item: '{{muscle}} {{sets}}',
    open: 'Abrir equilibrio de entrenamiento',
  },
  strength: {
    title: 'Fuerza',
    subtitle: 'Ejercicios que has registrado',
    empty: 'El historial de fuerza aparece cuando registras entrenamientos.',
    row: { one: '{{count}} sesión · última {{date}}', other: '{{count}} sesiones · última {{date}}' },
  },
  bodyWeight: {
    title: 'Peso corporal',
    subtitle: 'Tus registros — sin estimaciones.',
    emptyTitle: 'Aún no hay pesajes',
    emptyBody: 'Registra tu peso varias veces por semana para ver una tendencia fiable.',
    log: 'Registrar peso corporal',
    latest: 'Último · {{date}}',
    change: 'Cambio · {{range}}',
    chartRange: 'Rango del gráfico',
    proRanges: 'Rangos de 90 días y de todo el historial',
    chart: 'Tendencia del peso corporal',
    showAll: { one: 'Ver {{count}} registro', other: 'Ver los {{count}} registros' },
  },
  body: {
    title: 'Cuerpo',
    measurements: 'Medidas',
    measurementsSubtitle: 'Cintura, pecho, cadera, brazos, muslos, pantorrillas',
    photos: 'Fotos de progreso',
    photosSubtitle: 'Privadas, guardadas solo en este dispositivo',
  },
};
