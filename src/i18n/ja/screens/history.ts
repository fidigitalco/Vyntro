import type { Translation } from '../../en';

export const history: Translation['history'] = {
  title: 'ワークアウト履歴',
  sessions: { one: '{{count}}{{more}}回', other: '{{count}}{{more}}回' },
  minutes: '{{count}}分',
  emptyTitle: 'まだワークアウトがありません',
  emptyBody: '完了したワークアウトがここに表示されます。',
  olderTitle: {
    one: '以前のワークアウト{{count}}件',
    other: '以前のワークアウト{{count}}件',
  },
  olderBody: '無料版では直近{{days}}日分を表示します。それ以前のワークアウトも保存されており、Proで再び表示されます。',
};
