import type { Translation } from '../../en';

export const measurements: Translation['measurements'] = {
  title: '신체 치수',
  subtitle: '줄자로 직접 잰 치수',
  logToday: '오늘 기록',
  fillHint: '측정한 항목만 입력하세요. 비교할 수 있도록 같은 위치, 같은 시간대에 측정하세요.',
  save: '치수 저장',
  history: '기록',
  historyCount: { one: '측정한 날 {{count}}일', other: '측정한 날 {{count}}일' },
  empty: '아직 치수 기록이 없어요.',
  deleteDay: '{{date}} 삭제',
  deleteConfirm: '{{date}}의 치수를 삭제할까요?',
  siteValue: '{{site}} {{value}}',
  compareTitle: '비교 및 추세',
  gateTitle: '치수 비교',
  gateDescription: '원하는 두 날짜를 나란히 비교하고 부위별 추세를 확인하세요.',
  needTwo: '비교하려면 최소 이틀을 기록하세요.',
  from: '시작',
  to: '종료',
  trend: '{{site}} 추세',
  freeCount: {
    one: '무료 버전 측정일 {{limit}}일 중 {{count}}일',
    other: '무료 버전 측정일 {{limit}}일 중 {{count}}일',
  },
  limitTitle: '치수 기록 한도 도달',
  limitBody: '무료 버전은 측정일 {{limit}}일까지 포함해요. 저장된 치수는 유지돼요. 무제한으로 기록하려면 Pro로 업그레이드하거나 오래된 날을 삭제하세요.',
};
