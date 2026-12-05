import type { Translation } from '../../en';

export const history: Translation['history'] = {
  title: '운동 기록',
  sessions: { one: '{{count}}{{more}}회', other: '{{count}}{{more}}회' },
  minutes: '{{count}}분',
  emptyTitle: '아직 운동이 없어요',
  emptyBody: '완료한 운동이 여기에 표시돼요.',
  olderTitle: {
    one: '이전 운동 {{count}}개',
    other: '이전 운동 {{count}}개',
  },
  olderBody: '무료 버전은 최근 {{days}}일만 보여 줘요. 이전 운동도 저장되어 있으며 Pro에서 다시 표시돼요.',
};
