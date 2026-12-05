import type { Translation } from '../../en';

export const history: Translation['history'] = {
  title: 'Historial de entrenamientos',
  sessions: { one: '{{count}}{{more}} sesión', other: '{{count}}{{more}} sesiones' },
  minutes: '{{count}} min',
  emptyTitle: 'Aún no hay entrenamientos',
  emptyBody: 'Los entrenamientos completados aparecen aquí.',
  olderTitle: {
    one: '{{count}} entrenamiento anterior',
    other: '{{count}} entrenamientos anteriores',
  },
  olderBody: 'La versión gratuita muestra los últimos {{days}} días. Los entrenamientos anteriores siguen guardados y vuelven a aparecer con Pro.',
};
