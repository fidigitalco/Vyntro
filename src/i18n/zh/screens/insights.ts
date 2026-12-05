import type { Translation } from '../../en';

export const insights: Translation['insights'] = {
  title: '洞察',
  subtitle: '基于你自己记录的数据。',
  weekTargetMet: {
    one: '本周你已完成 {{count}} 次训练，达到了每周目标。',
    other: '本周你已完成 {{count}} 次训练，达到了每周目标。',
  },
  weekBehind: '本周已完成计划 {{target}} 次训练中的 {{done}} 次。',
  manyTrainingDays: '过去 7 天中你训练了 {{count}} 天。大多数计划都会安排休息日。',
  proteinBelow: {
    one: '最近 {{count}} 个记录日的蛋白质低于目标。',
    other: '最近 {{count}} 个记录日的蛋白质低于目标。',
  },
  proteinMet: {
    one: '最近 {{count}} 个记录日你达到了蛋白质目标。',
    other: '最近 {{count}} 个记录日你每天都达到了蛋白质目标。',
  },
  lowVolume: '本周你为{{muscle}}记录的直接组数较少（{{sets}}）。',
  strengthUp: '{{exercise}}：{{weeks}} 周内预估 1RM 提升 {{pct}}%。',
  stalled: '{{exercise}}：连续 3 次训练的最大重量相同。“下次目标”建议会告诉你如何继续进步。',
  weightChange: '{{days}} 天内体重变化 {{change}}。',
  weightStable: '{{days}} 天内体重保持稳定。',
  empty: '记录几次训练和餐食后，数据足够时就会显示洞察。',
  openReport: '打开周报',
};
