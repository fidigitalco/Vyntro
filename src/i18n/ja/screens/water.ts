import type { Translation } from '../../en';

export const water: Translation['water'] = {
  custom: 'カスタム',
  customAmount: '量（{{unit}}）',
  title: '水分',
  ofTarget: '{{value}} / {{target}} {{unit}}',
  add: '+{{amount}} {{unit}}',
  addA11y: '水を{{amount}} {{unit}}追加',
  undo: '直前を取り消す',
  target: '1日の目標',
  recommendedHint: 'あなたへの推奨：{{amount}}（体重1kgあたり約35ml）。空欄のままなら推奨値に従います。',
  remaining: '残り{{value}} {{unit}}',
  reached: '1日の目標を達成',
  progress: '水分の進捗',
  ml: 'ml',
  flOz: 'fl oz',
  l: 'L',
};
