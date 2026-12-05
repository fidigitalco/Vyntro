import type { Translation } from '../../en';

export const measurements: Translation['measurements'] = {
  title: 'Medidas',
  subtitle: 'Medidas con cinta que tomas tú mismo',
  logToday: 'Registrar hoy',
  fillHint: 'Rellena las que hayas medido. Mide en el mismo punto y a la misma hora del día para comparar mejor.',
  save: 'Guardar medidas',
  history: 'Historial',
  historyCount: { one: '{{count}} día de medidas', other: '{{count}} días de medidas' },
  empty: 'Aún no hay medidas.',
  deleteDay: 'Eliminar {{date}}',
  deleteConfirm: '¿Eliminar las medidas del {{date}}?',
  siteValue: '{{site}} {{value}}',
  compareTitle: 'Comparar y tendencias',
  gateTitle: 'Comparación de medidas',
  gateDescription: 'Compara dos fechas cualesquiera lado a lado y ve la tendencia de cada zona.',
  needTwo: 'Registra al menos dos días para comparar.',
  from: 'Desde',
  to: 'Hasta',
  trend: 'Tendencia: {{site}}',
  freeCount: {
    one: '{{count}} de {{limit}} días de medidas en la versión gratuita',
    other: '{{count}} de {{limit}} días de medidas en la versión gratuita',
  },
  limitTitle: 'Límite de medidas alcanzado',
  limitBody: 'La versión gratuita incluye {{limit}} días de medidas. Tus medidas guardadas se conservan. Pasa a Pro para medidas ilimitadas o elimina un día antiguo.',
};
