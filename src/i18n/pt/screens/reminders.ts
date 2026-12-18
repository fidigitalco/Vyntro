import type { Translation } from '../../en';

/** Reminders settings screen. */
export const reminders: Translation['reminders'] = {
  time: 'Horário',
  title: 'Lembretes',
  subtitle: 'Todos opcionais. Apenas notificações locais.',
  hour: 'Hora',
  minute: 'Minuto',
  workouts: {
    section: 'Treinos',
    title: 'Lembrete de dia de treino',
    description: 'Nos dias em que seu plano atual tem treino.',
  },
  weighIn: {
    section: 'Pesagem',
    title: 'Lembrete de pesagem',
    description: 'Diário ou uma vez por semana, no dia que você escolher.',
    daily: 'Diário',
  },
  nutrition: {
    section: 'Nutrição',
    title: 'Lembrete do diário alimentar',
    description: 'Um lembrete diário para registrar as refeições, se você estiver acompanhando.',
  },
  footer:
    'Os lembretes são informativos e fáceis de desativar. O timer de descanso também pode avisar você com o app em segundo plano, depois que as notificações forem permitidas.',
  permission: {
    title: 'As notificações estão desativadas',
    message: 'Permita notificações do FitFour nos Ajustes para usar lembretes.',
  },
};
