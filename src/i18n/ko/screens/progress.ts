import type { Translation } from '../../en';

export const progress: Translation['progress'] = {
  title: '진행 상황',
  consistency: {
    title: '꾸준함',
    subtitle: '주당 완료한 운동 · 목표 {{target}}',
    emptyTitle: '아직 운동이 없어요',
    emptyBody: '첫 운동을 완료하면 주간 꾸준함이 표시돼요.',
    workoutsChart: '최근 8주간 주당 운동 횟수',
    setsLabel: '주당 본 세트',
    setsChart: '최근 8주간 주당 본 세트',
  },
  balance: {
    title: '운동 균형',
    subtitle: '이번 주 근육 부위별 직접 세트',
    empty: '이번 주에는 아직 기록한 세트가 없어요.',
    item: '{{muscle}} {{sets}}',
    open: '운동 균형 열기',
  },
  strength: {
    title: '근력',
    subtitle: '기록한 운동',
    empty: '운동을 기록하면 근력 기록이 표시돼요.',
    row: { one: '{{count}}회 · 마지막 {{date}}', other: '{{count}}회 · 마지막 {{date}}' },
  },
  bodyWeight: {
    title: '체중',
    subtitle: '직접 기록한 값 — 추정치 없음.',
    emptyTitle: '아직 체중 기록이 없어요',
    emptyBody: '신뢰할 수 있는 추세를 보려면 주에 몇 번 체중을 기록하세요.',
    log: '체중 기록',
    latest: '최근 · {{date}}',
    change: '변화 · {{range}}',
    chartRange: '차트 기간',
    proRanges: '90일 및 전체 기간',
    chart: '체중 추세',
    showAll: { one: '기록 {{count}}개 모두 보기', other: '기록 {{count}}개 모두 보기' },
  },
  body: {
    title: '신체',
    measurements: '신체 치수',
    measurementsSubtitle: '허리, 가슴, 엉덩이, 팔, 허벅지, 종아리',
    photos: '진행 사진',
    photosSubtitle: '비공개, 이 기기에만 저장',
  },
};
