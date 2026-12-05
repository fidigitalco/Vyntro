import type { Translation } from '../../en';

export const progress: Translation['progress'] = {
  title: '进度',
  consistency: {
    title: '坚持度',
    subtitle: '每周完成的训练 · 目标 {{target}}',
    emptyTitle: '还没有训练',
    emptyBody: '完成第一次训练后，这里会显示你的每周坚持度。',
    workoutsChart: '最近 8 周每周训练次数',
    setsLabel: '每周正式组数',
    setsChart: '最近 8 周每周正式组数',
  },
  balance: {
    title: '训练平衡',
    subtitle: '本周各肌群的直接组数',
    empty: '本周还没有记录组数。',
    item: '{{muscle}} {{sets}}',
    open: '打开训练平衡',
  },
  strength: {
    title: '力量',
    subtitle: '你记录过的动作',
    empty: '记录训练后会显示力量历史。',
    row: { one: '{{count}} 次训练 · 最近 {{date}}', other: '{{count}} 次训练 · 最近 {{date}}' },
  },
  bodyWeight: {
    title: '体重',
    subtitle: '你记录的数据，不含估算。',
    emptyTitle: '还没有称重记录',
    emptyBody: '每周记录几次体重，即可看到可靠的趋势。',
    log: '记录体重',
    latest: '最新 · {{date}}',
    change: '变化 · {{range}}',
    chartRange: '图表范围',
    proRanges: '90 天和全部时间范围',
    chart: '体重趋势',
    showAll: { one: '显示全部 {{count}} 条记录', other: '显示全部 {{count}} 条记录' },
  },
  body: {
    title: '身体',
    measurements: '围度',
    measurementsSubtitle: '腰围、胸围、臀围、臂围、大腿围、小腿围',
    photos: '进度照片',
    photosSubtitle: '私密，只保存在此设备上',
  },
};
