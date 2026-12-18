import type { Translation } from '../../en';

export const tour: Translation['tour'] = {
  next: '다음',
  finish: '시작하기',
  skip: '둘러보기 건너뛰기',
  progress: '{{total}}단계 중 {{step}}단계',
  replay: '앱 둘러보기',
  replaySubtitle: '안내 둘러보기 다시 보기',
  steps: {
    welcome: {
      title: 'FitFour에 오신 것을 환영해요',
      body: '다섯 개 섹션을 빠르게 둘러봐요. 약 30초면 돼요.',
    },
    insights: {
      title: '오늘: 하루를 한눈에',
      body: '오늘의 운동, 다음 성장 목표, 단백질, 물, 그리고 내 데이터로 계산한 인사이트.',
    },
    train: {
      title: '운동: 플랜과 운동',
      body: '기본 플랜을 고르거나 직접 만든 뒤 운동을 시작하세요. 운동 라이브러리와 운동 기록도 여기에 있어요.',
    },
    workout: {
      title: '운동 기록하기',
      body: '무게와 반복 수를 입력하고 세트마다 체크하세요. 휴식 타이머가 자동으로 시작되고, 다음 목표 카드가 지난 운동을 바탕으로 신중한 성장을 제안해요.',
    },
    progress: {
      title: '진행: 변화를 확인하세요',
      body: '근육 부위별 운동 균형, 근력 추세, 체중, 신체 치수, 진행 사진, 주간 리포트.',
    },
    nutrition: {
      title: '영양: 단백질 먼저',
      body: '식사를 기록하고, 오늘 남은 단백질을 확인하고, 물 섭취를 기록하세요.',
    },
    profile: {
      title: '프로필: 내 설정',
      body: '언어, 단위, 목표 변경, 알림 설정, Apple 건강 연결, 데이터 백업, Pro 관리. 여기서 이 둘러보기를 다시 볼 수 있어요.',
    },
    done: {
      title: '준비 완료',
      body: '운동 탭에서 플랜을 고르는 것으로 시작하세요. 데이터는 이 기기에 비공개로 남아요.',
    },
  },
};
