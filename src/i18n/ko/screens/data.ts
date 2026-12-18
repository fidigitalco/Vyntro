import type { Translation } from '../../en';

/** Data & backup settings screen. */
export const data: Translation['data'] = {
  title: '데이터 및 백업',
  intro:
    '데이터는 이 기기에만 저장돼요. 정기적으로 백업을 내보내 안전한 곳(파일, iCloud Drive, Google Drive, 이메일)에 보관하세요.',
  backup: {
    section: '백업',
    export: '백업 내보내기',
    restore: '백업에서 복원',
    note: '백업에는 프로필, 플랜, 운동, 치수, 식단 일지가 포함돼요. 진행 사진은 포함되지 않으며 이 기기에 남아요.',
  },
  icloud: {
    section: 'iCloud 백업',
    frequency: '자동 백업',
    off: '끔',
    daily: '매일',
    weekly: '매주',
    monthly: '매월',
    lastBackup: '마지막 백업: {{date}}',
    never: '아직 iCloud 백업이 없어요',
    backupNow: '지금 iCloud에 백업',
    done: 'iCloud Drive에 저장했어요.',
    unavailable: '이 기능을 사용하려면 iOS 설정에서 iCloud에 로그인하고 iCloud Drive를 켜세요.',
    note: '백업은 파일 → iCloud Drive → FitFour에 저장되며, 최신 {{count}}개가 보관돼요. 앱을 열 때 실행돼요. 복원하려면 “백업에서 복원”을 누르고 해당 폴더에서 파일을 고르세요.',
  },
  gdrive: {
    section: 'Google Drive 백업',
    intro: '내 Google Drive에 백업을 저장하세요. FitFour는 자신이 만든 파일만 볼 수 있어요.',
    connect: 'Google Drive 연결',
    connected: 'Google Drive 연결됨',
    connectedAs: '연결됨: {{email}}',
    backupNow: '지금 Google Drive에 백업',
    restore: 'Google Drive에서 복원',
    done: 'Google Drive에 저장했어요.',
    noBackup: 'Google Drive에 아직 FitFour 백업이 없어요.',
    disconnect: '연결 해제',
    disconnectConfirm: {
      title: 'Google Drive 연결을 해제할까요?',
      message: 'Google Drive로의 자동 백업이 중단돼요. 이미 Drive에 있는 백업은 그대로 남아요.',
    },
    note: '백업은 Google Drive의 “FitFour” 폴더에 저장되며, 최신 {{count}}개가 보관돼요. 앱을 열 때 실행돼요.',
  },
  csv: {
    section: '스프레드시트 내보내기',
    workouts: '운동',
    workoutsSubtitle: '완료한 모든 세트',
    bodyWeight: '체중',
    foodDiary: '식단 일지',
  },
  danger: {
    section: '위험 구역',
    deleteAll: '모든 데이터 삭제',
  },
  restoreConfirm: {
    title: '이 백업을 복원할까요?',
    message:
      '{{date}} 백업: 운동 {{workouts}}개, 플랜 {{plans}}개, 체중 기록 {{weighIns}}개, 식단 기록 {{foodEntries}}개.\n\n이 기기의 현재 데이터가 모두 대체돼요 (진행 사진은 유지돼요).',
    confirm: '내 데이터 대체',
  },
  restored: {
    title: '복원됨',
    message: '데이터가 복원되었어요.',
  },
  wipeConfirm: {
    title: '모든 데이터를 삭제할까요?',
    message:
      '이 기기에서 프로필, 운동, 플랜, 치수, 사진, 식단 일지가 삭제돼요. 되돌릴 수 없어요. 먼저 백업을 내보내는 것을 고려하세요.',
    confirm: '모두 삭제',
  },
};
