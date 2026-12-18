import type { Translation } from '../../en';

export const water: Translation['water'] = {
  custom: '自定义',
  customAmount: '数量（{{unit}}）',
  title: '饮水',
  ofTarget: '{{value}} / {{target}} {{unit}}',
  add: '+{{amount}} {{unit}}',
  addA11y: '添加 {{amount}} {{unit}} 水',
  undo: '撤销上一次',
  target: '每日目标',
  recommendedHint: '为你推荐：{{amount}}（约每公斤体重 35 毫升）。留空则按推荐值。',
  remaining: '还剩 {{value}} {{unit}}',
  reached: '已达到每日目标',
  progress: '饮水进度',
  ml: 'ml',
  flOz: 'fl oz',
  l: 'L',
};
