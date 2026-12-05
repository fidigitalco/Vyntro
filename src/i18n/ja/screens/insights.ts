import type { Translation } from '../../en';

export const insights: Translation['insights'] = {
  title: 'インサイト',
  subtitle: 'あなた自身の記録データに基づいています。',
  weekTargetMet: {
    one: '今週は{{count}}回のワークアウトを完了し、週の目標を達成しました。',
    other: '今週は{{count}}回のワークアウトを完了し、週の目標を達成しました。',
  },
  weekBehind: '今週は予定{{target}}回中{{done}}回のワークアウトを完了しました。',
  manyTrainingDays: '直近7日間のうち{{count}}日トレーニングしました。ほとんどのプログラムには休養日が組み込まれています。',
  proteinBelow: {
    one: '直近{{count}}日の記録日でタンパク質が目標を下回りました。',
    other: '直近{{count}}日の記録日でタンパク質が目標を下回りました。',
  },
  proteinMet: {
    one: '直近{{count}}日の記録日でタンパク質の目標を達成しました。',
    other: '直近{{count}}日の記録日すべてでタンパク質の目標を達成しました。',
  },
  lowVolume: '今週は{{muscle}}の直接セット数が少なめでした（{{sets}}）。',
  strengthUp: '{{exercise}}：推定1RMが{{weeks}}週間で{{pct}}%アップ。',
  stalled: '{{exercise}}：3回続けて最大重量が同じです。次の目標の提案で、伸ばし続ける方法を確認できます。',
  weightChange: '体重は{{days}}日間で{{change}}。',
  weightStable: '体重は{{days}}日間安定しています。',
  empty: 'ワークアウトと食事をいくつか記録すると、十分なデータがそろった時点でインサイトが表示されます。',
  openReport: '週間レポートを開く',
};
