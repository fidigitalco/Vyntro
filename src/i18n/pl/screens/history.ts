import type { Translation } from '../../en';

export const history: Translation['history'] = {
  title: 'Historia treningów',
  sessions: {
    one: '{{count}}{{more}} trening',
    few: '{{count}}{{more}} treningi',
    many: '{{count}}{{more}} treningów',
    other: '{{count}}{{more}} treningu',
  },
  minutes: '{{count}} min',
  emptyTitle: 'Brak treningów',
  emptyBody: 'Tu pojawią się ukończone treningi.',
  olderTitle: {
    one: '{{count}} starszy trening',
    few: '{{count}} starsze treningi',
    many: '{{count}} starszych treningów',
    other: '{{count}} starszego treningu',
  },
  olderBody: 'Wersja darmowa pokazuje ostatnie {{days}} dni. Starsze treningi są nadal zapisane i wrócą z Pro.',
};
