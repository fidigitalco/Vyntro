import type { Translation } from '../../en';

/** Reminders settings screen. */
export const reminders: Translation['reminders'] = {
  time: '時刻',
  title: 'リマインダー',
  subtitle: 'すべて任意。ローカル通知のみです。',
  hour: '時',
  minute: '分',
  workouts: {
    section: 'ワークアウト',
    title: 'トレーニング日のリマインダー',
    description: '現在のプランでワークアウトが予定されている日に通知します。',
  },
  weighIn: {
    section: '体重測定',
    title: '体重測定のリマインダー',
    description: '毎日、または選んだ曜日に週1回。',
    daily: '毎日',
  },
  nutrition: {
    section: '栄養',
    title: '食事記録のリマインダー',
    description: '記録している方向けに、毎日食事の記録をお知らせします。',
  },
  footer:
    'リマインダーはお知らせ用で、簡単にオフにできます。通知を許可すると、アプリがバックグラウンドにあるときもレストタイマーでお知らせできます。',
  permission: {
    title: '通知がオフです',
    message: 'リマインダーを使うには、設定でFitFourの通知を許可してください。',
  },
};
