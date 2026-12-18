import type { Translation } from '../../en';

/** Apple Health settings screen. */
export const health: Translation['health'] = {
  subtitle: 'Opcional — desativado por padrão',
  connect: 'Conectar {{platform}}',
  connectDescription: 'Compartilhe treinos e peso corporal entre o FitFour e o Apple Saúde.',
  whatToSync: 'O que sincronizar',
  saveWorkouts: {
    title: 'Salvar treinos',
    description: 'Os treinos concluídos são salvos como Treino de Força, com horário de início e fim.',
  },
  saveWeight: {
    title: 'Salvar peso corporal',
    description: 'Os pesos que você registra no FitFour também são salvos no Apple Saúde.',
  },
  readWeight: {
    title: 'Ler peso corporal',
    description: 'Pesagens de balanças inteligentes ou outros apps são importadas (uma por dia).',
  },
  importNow: 'Importar peso agora',
  lastImport: 'Última importação: {{date}}',
  notImported: 'Ainda não importado.',
  checkedOnOpen: 'Novas pesagens também são verificadas quando o app abre.',
  privacySection: 'Privacidade',
  privacyText:
    'Os dados de saúde circulam apenas entre o FitFour e o Apple Saúde neste dispositivo. Eles nunca são enviados, vendidos ou usados para publicidade. Desativar isto interrompe a sincronização; os dados que já estão no Apple Saúde continuam lá e podem ser gerenciados no app Saúde.',
  openHealthSettings: 'Abrir ajustes do app Saúde',
  alerts: {
    connectedTitle: 'Apple Saúde conectado',
    importedDays: {
      one: '{{count}} dia de pesagem importado. ',
      other: '{{count}} dias de pesagem importados. ',
    },
    manageAccess: 'Você pode mudar o que o FitFour pode ler e gravar a qualquer momento no app Saúde → Perfil → Apps → FitFour.',
    couldNotConnect: 'Não foi possível conectar',
    importFinished: 'Importação concluída',
    importedNewDays: {
      one: '{{count}} novo dia de pesagem importado.',
      other: '{{count}} novos dias de pesagem importados.',
    },
    noNewWeighIns: 'Nenhuma pesagem nova encontrada. Os dias que você já registrou no FitFour ficam como estão.',
    importFailed: 'Falha na importação',
  },
};
