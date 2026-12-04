import type { Translation } from '../../en';

export const history: Translation['history'] = {
  title: 'Antrenman geçmişi',
  sessions: { one: '{{count}}{{more}} antrenman', other: '{{count}}{{more}} antrenman' },
  minutes: '{{count}} dk',
  emptyTitle: 'Henüz antrenman yok',
  emptyBody: 'Tamamlanan antrenmanlar burada görünür.',
  olderTitle: {
    one: '{{count}} eski antrenman',
    other: '{{count}} eski antrenman',
  },
  olderBody: 'Ücretsiz sürüm son {{days}} günü gösterir. Eski antrenmanlar saklanır ve Pro ile yeniden görünür.',
};
