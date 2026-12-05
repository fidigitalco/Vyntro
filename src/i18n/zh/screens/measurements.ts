import type { Translation } from '../../en';

export const measurements: Translation['measurements'] = {
  title: '围度',
  subtitle: '你自己用软尺测量的数据',
  logToday: '记录今天',
  fillHint: '填写你测量的部位。在相同位置、每天相同时间测量，结果更具可比性。',
  save: '保存围度',
  history: '历史',
  historyCount: { one: '{{count}} 个测量日', other: '{{count}} 个测量日' },
  empty: '还没有围度记录。',
  deleteDay: '删除 {{date}}',
  deleteConfirm: '删除 {{date}} 的围度记录？',
  siteValue: '{{site}} {{value}}',
  compareTitle: '对比与趋势',
  gateTitle: '围度对比',
  gateDescription: '并排对比任意两个日期，并查看每个部位的趋势。',
  needTwo: '至少记录两天才能对比。',
  from: '从',
  to: '到',
  trend: '{{site}}趋势',
  freeCount: {
    one: '免费版：{{count}} / {{limit}} 个测量日',
    other: '免费版：{{count}} / {{limit}} 个测量日',
  },
  limitTitle: '已达围度记录上限',
  limitBody: '免费版包含 {{limit}} 个测量日。已保存的记录会保留。升级 Pro 可无限记录，或删除一个旧的测量日。',
};
