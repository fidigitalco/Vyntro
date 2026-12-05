import type { Translation } from '../../en';

export const history: Translation['history'] = {
  title: '训练历史',
  sessions: { one: '{{count}}{{more}} 次训练', other: '{{count}}{{more}} 次训练' },
  minutes: '{{count}} 分钟',
  emptyTitle: '还没有训练',
  emptyBody: '已完成的训练会显示在这里。',
  olderTitle: {
    one: '{{count}} 次更早的训练',
    other: '{{count}} 次更早的训练',
  },
  olderBody: '免费版显示最近 {{days}} 天。更早的训练仍会保存，升级 Pro 后会重新显示。',
};
