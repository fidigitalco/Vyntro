import type { Translation } from '../../en';

/** Reminders settings screen. */
export const reminders: Translation['reminders'] = {
  time: '시간',
  title: '알림',
  subtitle: '모두 선택 사항이에요. 기기 내 알림만 사용해요.',
  hour: '시',
  minute: '분',
  workouts: {
    section: '운동',
    title: '운동하는 날 알림',
    description: '현재 플랜에 운동이 예정된 날에 알려 줘요.',
  },
  weighIn: {
    section: '체중 기록',
    title: '체중 기록 알림',
    description: '매일, 또는 원하는 요일에 주 1회.',
    daily: '매일',
  },
  nutrition: {
    section: '영양',
    title: '식단 기록 알림',
    description: '식단을 기록 중이라면 매일 식사 기록을 알려 줘요.',
  },
  footer:
    '알림은 정보 제공용이며 쉽게 끌 수 있어요. 알림을 허용하면 앱이 백그라운드에 있을 때도 휴식 타이머가 알려 줄 수 있어요.',
  permission: {
    title: '알림이 꺼져 있어요',
    message: '알림을 사용하려면 설정에서 FitFour의 알림을 허용하세요.',
  },
};
