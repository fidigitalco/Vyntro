import type { Translation } from '../en';

/** Text produced by domain logic: progression explanations, workout summaries, PRs, notifications. */
export const progression: Translation['progression'] = {
  noHistory: '还没有之前的训练记录。选择一个你能以良好控制完成 {{repMin}}–{{repMax}} 次的重量。',
  topRangeHighEffort: '你达到了次数区间的上限，但感觉接近力竭。请继续使用这个重量，直到感觉更轻松。',
  topRange: '上次所有组都达到了目标次数区间的上限。',
  topRangeAssisted: '上次所有组都达到了目标次数区间的上限。试着稍微减少助力。',
  twoSessionsBelow: '在这个重量下连续两次训练大多低于目标区间。稍微减重可能有助于回到区间内。',
  belowRange: '大部分组低于目标次数区间。继续使用这个重量，争取保持在区间内。',
  fewerReps: '在这个重量下，总次数比上次少。先重复这个重量，不要加重。',
  fewerSets: '在这个重量下你完成了计划 {{target}} 组中的 {{done}} 组。重复这个重量，争取完成每一组。',
  addReps: '保持相同重量，先尝试每组多做一次，再增加重量。',
};

export const summary: Translation['summary'] = {
  setsAcross: '{{exercises}}，共 {{sets}}',
  inMinutes: '用时 {{minutes}} 分钟',
  volumeSame: '训练量与上次大致相同。',
  volumeUp: '训练量比上次增加 {{pct}}%。',
  volumeDown: '训练量比上次减少 {{pct}}%。',
  prs: { one: '{{count}} 项个人纪录。', other: '{{count}} 项个人纪录。' },
};

export const notifications: Translation['notifications'] = {
  channelReminders: '提醒',
  channelRest: '休息计时',
  trainingDayTitle: '训练日',
  trainingDayBody: '今天计划进行 {{name}}。',
  weighInTitle: '称重',
  weighInBody: '如果你想追踪趋势，记得记录体重。',
  foodLogTitle: '饮食记录',
  foodLogBody: '如果你在记录饮食，别忘了记录今天的餐食。',
  restTitle: '休息结束',
  restBody: '准备好下一组了。',
};

export const defaults: Translation['defaults'] = {
  workoutName: '训练',
  planName: '我的计划',
  dayName: '第 {{n}} 天',
  copySuffix: '{{name}}（副本）',
};
