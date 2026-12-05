import type { Translation } from '../../en';

export const history: Translation['history'] = {
  title: 'Histórico de treinos',
  sessions: { one: '{{count}}{{more}} treino', other: '{{count}}{{more}} treinos' },
  minutes: '{{count}} min',
  emptyTitle: 'Nenhum treino ainda',
  emptyBody: 'Os treinos concluídos aparecem aqui.',
  olderTitle: {
    one: '{{count}} treino mais antigo',
    other: '{{count}} treinos mais antigos',
  },
  olderBody: 'A versão gratuita mostra os últimos {{days}} dias. Os treinos mais antigos continuam salvos e voltam a aparecer com o Pro.',
};
