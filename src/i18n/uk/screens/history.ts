import type { Translation } from '../../en';

export const history: Translation['history'] = {
  title: 'Історія тренувань',
  sessions: {
    one: '{{count}}{{more}} тренування',
    few: '{{count}}{{more}} тренування',
    many: '{{count}}{{more}} тренувань',
    other: '{{count}}{{more}} тренування',
  },
  minutes: '{{count}} хв',
  emptyTitle: 'Тренувань ще немає',
  emptyBody: 'Тут зʼявляться завершені тренування.',
  olderTitle: {
    one: '{{count}} старіше тренування',
    few: '{{count}} старіші тренування',
    many: '{{count}} старіших тренувань',
    other: '{{count}} старішого тренування',
  },
  olderBody: 'Безкоштовна версія показує останні {{days}} днів. Старіші тренування збережені й знову зʼявляться з Pro.',
};
