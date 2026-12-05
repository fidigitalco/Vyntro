import type { Translation } from '../en';

/** Text produced by domain logic: progression explanations, workout summaries, PRs, notifications. */
export const progression: Translation['progression'] = {
  noHistory: '이전 운동 기록이 없어요. 좋은 자세로 {{repMin}}–{{repMax}}회 들 수 있는 무게를 고르세요.',
  topRangeHighEffort:
    '목표 반복 범위의 상한에 도달했지만, 거의 최대 강도였다고 기록했어요. 더 수월하게 느껴질 때까지 이 무게를 반복하세요.',
  topRange: '지난번 모든 세트에서 목표 반복 범위의 상한에 도달했어요.',
  topRangeAssisted: '지난번 모든 세트에서 목표 반복 범위의 상한에 도달했어요. 보조를 조금 줄여 보세요.',
  twoSessionsBelow: '이 무게에서 두 번 연속 대부분의 세트가 목표 범위에 못 미쳤어요. 무게를 조금 줄이면 다시 범위 안으로 돌아오는 데 도움이 될 수 있어요.',
  belowRange: '대부분의 세트가 목표 반복 범위에 못 미쳤어요. 이 무게를 반복하며 범위 안에 머무는 것을 목표로 하세요.',
  fewerReps: '이 무게에서 지난번보다 총 반복 수가 적었어요. 무게를 올리기보다 한 번 더 반복하세요.',
  fewerSets: '이 무게로 계획한 {{target}}세트 중 {{done}}세트를 완료했어요. 다시 반복하며 모든 세트를 완료해 보세요.',
  addReps: '무게를 올리기 전에 같은 무게로 세트마다 1회씩 더 해 보세요.',
};

export const summary: Translation['summary'] = {
  setsAcross: '{{exercises}}, {{sets}}',
  inMinutes: '{{minutes}}분 동안',
  volumeSame: '볼륨이 지난번과 비슷해요.',
  volumeUp: '볼륨이 지난번보다 {{pct}}% 늘었어요.',
  volumeDown: '볼륨이 지난번보다 {{pct}}% 줄었어요.',
  prs: { one: '개인 기록 {{count}}개.', other: '개인 기록 {{count}}개.' },
};

export const notifications: Translation['notifications'] = {
  channelReminders: '알림',
  channelRest: '휴식 타이머',
  trainingDayTitle: '운동하는 날',
  trainingDayBody: '오늘은 {{name}} 운동이 예정되어 있어요.',
  weighInTitle: '체중 기록',
  weighInBody: '추세를 확인하고 싶다면 체중을 기록하세요.',
  foodLogTitle: '식단 기록',
  foodLogBody: '식단을 기록 중이라면 오늘 먹은 음식을 기록해 주세요.',
  restTitle: '휴식 끝',
  restBody: '다음 세트를 시작할 준비가 됐어요.',
};

export const defaults: Translation['defaults'] = {
  workoutName: '운동',
  planName: '내 플랜',
  dayName: '{{n}}일차',
  copySuffix: '{{name}} (사본)',
};
