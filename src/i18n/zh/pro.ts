import type { Translation } from '../en';

/** Pro features, subscription disclosure and the paywall screen. */
export const pro: Translation['pro'] = {
  features: {
    plans: { title: '无限训练计划', description: '免费版包含 {{limit}} 个启用的计划。' },
    history: { title: '完整训练历史', description: '查看你记录的每一次训练。免费版显示最近 {{days}} 天；更早的训练仍会保存。' },
    ai: { title: '更多 AI 请求', description: '每月更多的 AI 教练提问和食物扫描。' },
    photos: { title: '更多进度照片', description: '长期保存你的进度照片记录。' },
    measurements: { title: '无限身体围度记录', description: '随时记录身体围度，不限次数。' },
    stats: { title: '高级统计与报告', description: '肌群训练量、力量趋势、更长的图表范围和详细周报。' },
    templates: { title: '更多计划模板', description: 'Push/Pull/Legs、5 天分化和纯哑铃计划。' },
    compare: { title: '围度与照片对比', description: '并排对比任意两个日期。' },
    csv: { title: 'CSV 导出', description: '以表格格式导出训练、体重和饮食数据。' },
  },
  disclosure:
    '月度和年度订阅会自动续订，除非在当前周期结束前至少 24 小时取消。续订费用将在周期结束前 24 小时内从你的账户扣除。你可以随时在 App Store 或 Google Play 账户设置中管理或取消订阅。终身版为一次性购买。Pro 到期后不会删除任何数据：所有数据都保留在此设备上，并重新适用免费版限制。',
};
