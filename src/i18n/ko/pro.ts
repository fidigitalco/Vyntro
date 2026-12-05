import type { Translation } from '../en';

/** Pro features, subscription disclosure and the paywall screen. */
export const pro: Translation['pro'] = {
  features: {
    plans: { title: '무제한 운동 프로그램', description: '무료 버전은 활성 프로그램 {{limit}}개를 포함해요.' },
    history: { title: '전체 운동 기록', description: '기록한 모든 운동을 볼 수 있어요. 무료 버전은 최근 {{days}}일만 보여 주며, 이전 운동도 저장은 돼요.' },
    ai: { title: '더 많은 AI 요청', description: '매달 훨씬 더 많은 AI 코치 질문과 음식 스캔.' },
    photos: { title: '더 많은 진행 사진', description: '진행 상황을 오래도록 사진으로 기록하세요.' },
    measurements: { title: '무제한 신체 치수', description: '원하는 만큼 자주 신체 치수를 기록하세요.' },
    stats: { title: '고급 통계 및 리포트', description: '근육별 볼륨, 근력 추세, 더 긴 차트 기간과 상세한 주간 리포트.' },
    templates: { title: '더 많은 플랜 템플릿', description: 'Push/Pull/Legs, 5일 분할, 덤벨 전용 플랜.' },
    compare: { title: '치수 및 사진 비교', description: '원하는 두 날짜를 나란히 비교하세요.' },
    csv: { title: 'CSV 내보내기', description: '운동, 체중, 영양 데이터를 스프레드시트용으로 내보내기.' },
  },
  disclosure:
    '월간 및 연간 플랜은 현재 기간 종료 최소 24시간 전에 취소하지 않으면 자동으로 갱신돼요. 갱신 요금은 기간 종료 전 24시간 이내에 계정으로 청구돼요. App Store 또는 Google Play 계정 설정에서 언제든지 관리하거나 취소할 수 있어요. 평생 이용권은 일회성 구매예요. Pro가 종료되어도 아무것도 삭제되지 않아요: 모든 데이터는 이 기기에 남고 무료 제한이 다시 적용돼요.',
};
