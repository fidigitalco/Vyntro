import type { Translation } from '../../en';

export const measurements: Translation['measurements'] = {
  title: 'Medidas',
  subtitle: 'Medidas com fita que você mesmo faz',
  logToday: 'Registrar hoje',
  fillHint: 'Preencha as que você mediu. Meça no mesmo ponto e horário do dia para resultados comparáveis.',
  save: 'Salvar medidas',
  history: 'Histórico',
  historyCount: { one: '{{count}} dia de medidas', other: '{{count}} dias de medidas' },
  empty: 'Nenhuma medida ainda.',
  deleteDay: 'Excluir {{date}}',
  deleteConfirm: 'Excluir as medidas de {{date}}?',
  siteValue: '{{site}} {{value}}',
  compareTitle: 'Comparar e tendências',
  gateTitle: 'Comparação de medidas',
  gateDescription: 'Compare duas datas lado a lado e veja a tendência de cada local.',
  needTwo: 'Registre pelo menos dois dias para comparar.',
  from: 'De',
  to: 'Até',
  trend: 'Tendência de {{site}}',
  freeCount: {
    one: '{{count}} de {{limit}} dias de medidas na versão gratuita',
    other: '{{count}} de {{limit}} dias de medidas na versão gratuita',
  },
  limitTitle: 'Limite de medidas atingido',
  limitBody: 'A versão gratuita inclui {{limit}} dias de medidas. Suas medidas salvas continuam. Assine o Pro para medidas ilimitadas ou exclua um dia antigo.',
};
