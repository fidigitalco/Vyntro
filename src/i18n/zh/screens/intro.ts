import type { Translation } from '../../en';

export const intro: Translation['intro'] = {
  skip: '跳过',
  next: '下一步',
  start: '登录或创建账户',
  slideA11y: '第 {{n}} 页，共 {{total}} 页',
  slides: {
    today: { title: '一眼看清你的一天', body: '今天的训练、下一个进阶目标、蛋白质和饮水，以及来自你自己数据的清晰洞察。' },
    train: { title: '计划和记录训练', body: '每天的日历、为你挑选的现成计划，以及带休息计时和个人纪录的快速记组。' },
    nutrition: { title: '饮食记录很简单', body: '输入食物，选择克数或份量，热量、蛋白质、碳水和脂肪会自动计算。内置 160 多种食物。' },
    progress: { title: '看到真实进步', body: '力量趋势、每周肌群平衡、体重、围度、照片和周报。' },
  },
};
