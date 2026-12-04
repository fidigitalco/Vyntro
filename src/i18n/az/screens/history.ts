import type { Translation } from '../../en';

export const history: Translation['history'] = {
  title: 'Məşq tarixçəsi',
  sessions: { one: '{{count}}{{more}} məşq', other: '{{count}}{{more}} məşq' },
  minutes: '{{count}} dəq',
  emptyTitle: 'Hələ məşq yoxdur',
  emptyBody: 'Tamamlanmış məşqlər burada görünür.',
  olderTitle: {
    one: '{{count}} köhnə məşq',
    other: '{{count}} köhnə məşq',
  },
  olderBody: 'Pulsuz versiya son {{days}} günü göstərir. Köhnə məşqlər saxlanılır və Pro ilə yenidən görünür.',
};
