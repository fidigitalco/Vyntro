import type { Translation } from '../../en';

export const insights: Translation['insights'] = {
  title: '인사이트',
  subtitle: '직접 기록한 데이터를 바탕으로 해요.',
  weekTargetMet: {
    one: '이번 주 운동 {{count}}회를 완료했어요 — 주간 목표 달성!',
    other: '이번 주 운동 {{count}}회를 완료했어요 — 주간 목표 달성!',
  },
  weekBehind: '이번 주 계획한 운동 {{target}}회 중 {{done}}회 완료.',
  manyTrainingDays: '최근 7일 중 {{count}}일 운동했어요. 대부분의 프로그램에는 계획된 휴식일이 포함돼요.',
  proteinBelow: {
    one: '최근 기록한 {{count}}일 동안 단백질이 목표보다 적었어요.',
    other: '최근 기록한 {{count}}일 동안 단백질이 목표보다 적었어요.',
  },
  proteinMet: {
    one: '최근 기록한 {{count}}일 동안 단백질 목표를 달성했어요.',
    other: '최근 기록한 {{count}}일 동안 매일 단백질 목표를 달성했어요.',
  },
  lowVolume: '이번 주 {{muscle}} 직접 세트가 적었어요 ({{sets}}).',
  strengthUp: '{{exercise}}: {{weeks}}주 동안 추정 1RM {{pct}}% 상승.',
  stalled: '{{exercise}}: 3회 연속 최고 무게가 같아요. 다음 목표 제안에서 계속 성장하는 방법을 확인하세요.',
  weightChange: '{{days}}일 동안 체중 {{change}}.',
  weightStable: '{{days}}일 동안 체중이 안정적이에요.',
  empty: '운동과 식사를 몇 번 기록하세요 — 데이터가 충분해지면 인사이트가 나타나요.',
  openReport: '주간 리포트 열기',
};
