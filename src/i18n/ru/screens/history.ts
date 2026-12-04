import type { Translation } from '../../en';

export const history: Translation['history'] = {
  title: 'История тренировок',
  sessions: {
    one: '{{count}}{{more}} тренировка',
    few: '{{count}}{{more}} тренировки',
    many: '{{count}}{{more}} тренировок',
    other: '{{count}}{{more}} тренировки',
  },
  minutes: '{{count}} мин',
  emptyTitle: 'Тренировок пока нет',
  emptyBody: 'Здесь появятся завершённые тренировки.',
  olderTitle: {
    one: '{{count}} более старая тренировка',
    few: '{{count}} более старые тренировки',
    many: '{{count}} более старых тренировок',
    other: '{{count}} более старой тренировки',
  },
  olderBody: 'Бесплатная версия показывает последние {{days}} дней. Старые тренировки сохранены и снова появятся с Pro.',
};
