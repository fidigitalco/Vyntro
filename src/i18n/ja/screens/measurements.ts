import type { Translation } from '../../en';

export const measurements: Translation['measurements'] = {
  title: '身体測定',
  subtitle: 'メジャーで自分で測った値',
  logToday: '今日の記録',
  fillHint: '測った項目を入力してください。同じ部位を同じ時間帯に測ると比較しやすくなります。',
  save: '測定値を保存',
  history: '履歴',
  historyCount: { one: '{{count}}日分の測定', other: '{{count}}日分の測定' },
  empty: 'まだ測定値がありません。',
  deleteDay: '{{date}}を削除',
  deleteConfirm: '{{date}}の測定値を削除しますか？',
  siteValue: '{{site}} {{value}}',
  compareTitle: '比較と推移',
  gateTitle: '測定値の比較',
  gateDescription: '任意の2つの日付を並べて比較し、部位ごとの推移を確認できます。',
  needTwo: '比較するには2日以上記録してください。',
  from: '開始',
  to: '終了',
  trend: '{{site}}の推移',
  freeCount: {
    one: '無料版：測定 {{count}} / {{limit}}日',
    other: '無料版：測定 {{count}} / {{limit}}日',
  },
  limitTitle: '測定の上限に達しました',
  limitBody: '無料版では{{limit}}日分の測定を記録できます。保存済みの測定値は残ります。無制限に記録するにはProにアップグレードするか、古い日を削除してください。',
};
