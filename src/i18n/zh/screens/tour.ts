import type { Translation } from '../../en';

export const tour: Translation['tour'] = {
  next: '下一步',
  finish: '开始吧',
  skip: '跳过导览',
  progress: '第 {{step}} 步，共 {{total}} 步',
  replay: '应用导览',
  replaySubtitle: '重新查看引导导览',
  steps: {
    welcome: {
      title: '欢迎使用 FitFour',
      body: '快速了解五个板块，大约 30 秒。',
    },
    insights: {
      title: '今天：一眼看清你的一天',
      body: '今天的训练、下一个进阶目标、蛋白质、饮水，以及根据你自己的数据计算的洞察。',
    },
    train: {
      title: '训练：计划与训练',
      body: '选择入门计划或自己制定，然后开始训练。动作库和训练历史也在这里。',
    },
    workout: {
      title: '记录训练',
      body: '输入重量和次数，并勾选每一组。休息计时会自动开始，“下次目标”卡片会根据上次训练给出稳妥的进阶建议。',
    },
    progress: {
      title: '进度：看看有什么变化',
      body: '各肌群的训练平衡、力量趋势、体重、围度、进度照片和周报。',
    },
    nutrition: {
      title: '饮食：蛋白质优先',
      body: '记录餐食，查看今天还差多少蛋白质，并追踪饮水。',
    },
    profile: {
      title: '我的：你的设置',
      body: '更改语言、单位和目标，设置提醒，连接 Apple 健康，备份数据并管理 Pro。你可以在这里重新查看此导览。',
    },
    done: {
      title: '一切就绪',
      body: '先在“训练”中选择一个计划吧。你的数据私密地保存在此设备上。',
    },
  },
};
