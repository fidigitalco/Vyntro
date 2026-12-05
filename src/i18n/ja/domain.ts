import type { Translation } from '../en';

/** Text produced by domain logic: progression explanations, workout summaries, PRs, notifications. */
export const progression: Translation['progression'] = {
  noHistory: '過去の記録はまだありません。{{repMin}}〜{{repMax}}回をコントロールして挙げられる重量を選んでください。',
  topRangeHighEffort:
    '目標回数の上限に達しましたが、ほぼ限界の強度でした。もっと楽に感じるまでこの重量を続けましょう。',
  topRange: '前回はすべてのセットで目標回数の上限に達しました。',
  topRangeAssisted: '前回はすべてのセットで目標回数の上限に達しました。補助を少し減らしてみましょう。',
  twoSessionsBelow: 'この重量で2回連続、ほとんどのセットが目標回数を下回りました。少し重量を下げると目標範囲に戻しやすくなります。',
  belowRange: 'ほとんどのセットが目標回数を下回りました。この重量を続け、範囲内を目指しましょう。',
  fewerReps: 'この重量で前回より合計回数が少なくなりました。重量は上げずにもう一度挑戦しましょう。',
  fewerSets: 'この重量で予定{{target}}セット中{{done}}セットを完了しました。もう一度、全セット完了を目指しましょう。',
  addReps: '重量はそのままで、まずは各セットの回数を1回増やしてみましょう。',
};

export const summary: Translation['summary'] = {
  setsAcross: '{{exercises}}で{{sets}}',
  inMinutes: '{{minutes}}分',
  volumeSame: 'ボリュームは前回とほぼ同じです。',
  volumeUp: 'ボリュームは前回より{{pct}}%増加。',
  volumeDown: 'ボリュームは前回より{{pct}}%減少。',
  prs: { one: '自己ベスト{{count}}件。', other: '自己ベスト{{count}}件。' },
};

export const notifications: Translation['notifications'] = {
  channelReminders: 'リマインダー',
  channelRest: 'レストタイマー',
  trainingDayTitle: 'トレーニングの日',
  trainingDayBody: '今日は{{name}}の予定です。',
  weighInTitle: '体重測定',
  weighInBody: '推移を見たい場合は体重を記録しましょう。',
  foodLogTitle: '食事記録',
  foodLogBody: '記録している方は、今日の食事を記録しましょう。',
  restTitle: 'レスト終了',
  restBody: '次のセットの準備ができました。',
};

export const defaults: Translation['defaults'] = {
  workoutName: 'ワークアウト',
  planName: 'マイプラン',
  dayName: '{{n}}日目',
  copySuffix: '{{name}}（コピー）',
};
