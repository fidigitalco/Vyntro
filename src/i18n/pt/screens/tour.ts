import type { Translation } from '../../en';

export const tour: Translation['tour'] = {
  next: 'Próximo',
  finish: 'Vamos lá',
  skip: 'Pular tour',
  progress: 'Etapa {{step}} de {{total}}',
  replay: 'Tour do app',
  replaySubtitle: 'Mostrar o tour guiado de novo',
  steps: {
    welcome: {
      title: 'Boas-vindas ao FitFour',
      body: 'Um tour rápido pelas cinco seções. Leva cerca de 30 segundos.',
    },
    insights: {
      title: 'Hoje: seu dia num relance',
      body: 'O treino de hoje, sua próxima meta de progressão, proteína, água e insights calculados a partir dos seus dados.',
    },
    train: {
      title: 'Treinar: planos e treinos',
      body: 'Escolha um plano inicial ou monte o seu e comece um treino. A biblioteca de exercícios e seu histórico de treinos também ficam aqui.',
    },
    workout: {
      title: 'Registrando um treino',
      body: 'Informe peso e reps e marque cada série. O timer de descanso começa sozinho, e o cartão de próxima meta sugere uma progressão cautelosa com base no último treino.',
    },
    progress: {
      title: 'Progresso: veja o que está mudando',
      body: 'Equilíbrio do treino por grupo muscular, tendências de força, peso corporal, medidas, fotos de progresso e seu relatório semanal.',
    },
    nutrition: {
      title: 'Nutrição: proteína primeiro',
      body: 'Registre refeições, veja quanta proteína falta hoje e acompanhe sua água.',
    },
    profile: {
      title: 'Perfil: seus ajustes',
      body: 'Mude idioma, unidades e metas, configure lembretes, conecte o Apple Saúde, faça backup dos seus dados e gerencie o Pro. Você pode rever este tour aqui.',
    },
    done: {
      title: 'Tudo pronto',
      body: 'Comece escolhendo um plano em Treinar. Seus dados ficam privados neste dispositivo.',
    },
  },
};
