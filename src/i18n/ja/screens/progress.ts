import type { Translation } from '../../en';

export const progress: Translation['progress'] = {
  title: '進捗',
  consistency: {
    title: '継続',
    subtitle: '週ごとの完了ワークアウト · 目標{{target}}',
    emptyTitle: 'まだワークアウトがありません',
    emptyBody: '最初のワークアウトを完了すると、週ごとの継続状況が表示されます。',
    workoutsChart: '直近8週間の週ごとのワークアウト数',
    setsLabel: '週ごとの本セット数',
    setsChart: '直近8週間の週ごとの本セット数',
  },
  balance: {
    title: 'トレーニングバランス',
    subtitle: '今週の筋群ごとの直接セット数',
    empty: '今週はまだセットが記録されていません。',
    item: '{{muscle}} {{sets}}',
    open: 'トレーニングバランスを開く',
  },
  strength: {
    title: '筋力',
    subtitle: '記録した種目',
    empty: 'ワークアウトを記録すると筋力の履歴が表示されます。',
    row: { one: '{{count}}回 · 最終 {{date}}', other: '{{count}}回 · 最終 {{date}}' },
  },
  bodyWeight: {
    title: '体重',
    subtitle: '記録した値のみで、推定値は含みません。',
    emptyTitle: 'まだ体重の記録がありません',
    emptyBody: '週に数回体重を記録すると、信頼できる推移がわかります。',
    log: '体重を記録',
    latest: '最新 · {{date}}',
    change: '変化 · {{range}}',
    chartRange: 'グラフの期間',
    proRanges: '90日・全期間の表示',
    chart: '体重の推移',
    showAll: { one: '全{{count}}件を表示', other: '全{{count}}件を表示' },
  },
  body: {
    title: '体',
    measurements: '身体測定',
    measurementsSubtitle: 'ウエスト、胸囲、ヒップ、腕、太もも、ふくらはぎ',
    photos: '進捗写真',
    photosSubtitle: '非公開・このデバイスにのみ保存',
  },
};
