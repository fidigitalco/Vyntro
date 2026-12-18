import type { Translation } from '../../en';

/** Apple Health settings screen. */
export const health: Translation['health'] = {
  subtitle: '선택 사항 — 기본값은 꺼짐',
  connect: '{{platform}} 연결',
  connectDescription: 'FitFour와 Apple 건강 간에 운동과 체중을 공유하세요.',
  whatToSync: '동기화 항목',
  saveWorkouts: {
    title: '운동 저장',
    description: '완료한 운동이 시작 및 종료 시간과 함께 근력 운동으로 저장돼요.',
  },
  saveWeight: {
    title: '체중 저장',
    description: 'FitFour에 기록한 체중이 Apple 건강에도 저장돼요.',
  },
  readWeight: {
    title: '체중 읽기',
    description: '스마트 체중계나 다른 앱의 체중 기록을 가져와요 (하루 1개).',
  },
  importNow: '지금 체중 가져오기',
  lastImport: '마지막 가져오기: {{date}}',
  notImported: '아직 가져오지 않았어요.',
  checkedOnOpen: '앱을 열 때도 새 체중 기록을 확인해요.',
  privacySection: '개인정보',
  privacyText:
    '건강 데이터는 이 기기의 FitFour와 Apple 건강 사이에서만 이동해요. 절대 업로드, 판매되거나 광고에 사용되지 않아요. 이 기능을 끄면 동기화가 중단돼요. 이미 Apple 건강에 있는 데이터는 그대로 남으며 건강 앱에서 관리할 수 있어요.',
  openHealthSettings: '건강 앱 설정 열기',
  alerts: {
    connectedTitle: 'Apple 건강 연결됨',
    importedDays: {
      one: '체중 기록 {{count}}일을 가져왔어요. ',
      other: '체중 기록 {{count}}일을 가져왔어요. ',
    },
    manageAccess: 'FitFour가 읽고 쓸 수 있는 항목은 언제든지 건강 앱 → 프로필 → 앱 → FitFour에서 변경할 수 있어요.',
    couldNotConnect: '연결할 수 없어요',
    importFinished: '가져오기 완료',
    importedNewDays: {
      one: '새 체중 기록 {{count}}일을 가져왔어요.',
      other: '새 체중 기록 {{count}}일을 가져왔어요.',
    },
    noNewWeighIns: '새 체중 기록이 없어요. FitFour에 이미 기록한 날은 그대로 유지돼요.',
    importFailed: '가져오기 실패',
  },
};
