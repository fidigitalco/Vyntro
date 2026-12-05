import type { Translation } from '../../en';

export const history: Translation['history'] = {
  title: 'Trainingsverlauf',
  sessions: { one: '{{count}}{{more}} Einheit', other: '{{count}}{{more}} Einheiten' },
  minutes: '{{count}} Min.',
  emptyTitle: 'Noch keine Trainings',
  emptyBody: 'Abgeschlossene Trainings erscheinen hier.',
  olderTitle: {
    one: '{{count}} älteres Training',
    other: '{{count}} ältere Trainings',
  },
  olderBody: 'Die Gratisversion zeigt die letzten {{days}} Tage. Ältere Trainings bleiben gespeichert und erscheinen mit Pro wieder.',
};
