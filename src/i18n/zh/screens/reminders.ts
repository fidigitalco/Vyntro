import type { Translation } from '../../en';

/** Reminders settings screen. */
export const reminders: Translation['reminders'] = {
  time: '时间',
  title: '提醒',
  subtitle: '全部可选。仅使用本地通知。',
  hour: '小时',
  minute: '分钟',
  workouts: {
    section: '训练',
    title: '训练日提醒',
    description: '在当前计划安排训练的日子提醒。',
  },
  weighIn: {
    section: '称重',
    title: '称重提醒',
    description: '每天，或每周在你选择的一天提醒。',
    daily: '每天',
  },
  nutrition: {
    section: '饮食',
    title: '饮食记录提醒',
    description: '如果你在记录饮食，每天提醒你记录餐食。',
  },
  footer: '提醒仅供参考，可随时关闭。允许通知后，应用在后台时休息计时器也可以提醒你。',
  permission: {
    title: '通知已关闭',
    message: '请在设置中允许 FitFour 发送通知以使用提醒。',
  },
};
