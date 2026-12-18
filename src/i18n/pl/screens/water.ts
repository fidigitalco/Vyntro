import type { Translation } from '../../en';

export const water: Translation['water'] = {
  custom: 'Własna',
  customAmount: 'Ilość ({{unit}})',
  title: 'Woda',
  ofTarget: '{{value}} / {{target}} {{unit}}',
  add: '+{{amount}} {{unit}}',
  addA11y: 'Dodaj {{amount}} {{unit}} wody',
  undo: 'Cofnij ostatnie',
  target: 'Cel dzienny',
  recommendedHint: 'Zalecane dla ciebie: {{amount}} (ok. 35 ml na kg masy ciała). Zostaw puste, aby się tego trzymać.',
  remaining: 'Zostało {{value}} {{unit}}',
  reached: 'Cel dzienny osiągnięty',
  progress: 'Postęp wody',
  ml: 'ml',
  flOz: 'fl oz',
  l: 'l',
};
