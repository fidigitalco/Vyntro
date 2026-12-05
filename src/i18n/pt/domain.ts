import type { Translation } from '../en';

/** Text produced by domain logic: progression explanations, workout summaries, PRs, notifications. */
export const progression: Translation['progression'] = {
  noHistory: 'Nenhum treino anterior registrado. Escolha uma carga que você consiga levantar por {{repMin}}–{{repMax}} reps com bom controle.',
  topRangeHighEffort:
    'Você chegou ao topo da sua faixa de reps, mas relatou esforço quase máximo. Repita esta carga até ela parecer mais tranquila.',
  topRange: 'Da última vez, você chegou ao topo da faixa de reps em todas as séries.',
  topRangeAssisted: 'Da última vez, você chegou ao topo da faixa de reps em todas as séries. Tente um pouco menos de assistência.',
  twoSessionsBelow: 'Dois treinos seguidos quase sempre abaixo da faixa-alvo com esta carga. Uma pequena redução pode ajudar você a voltar à faixa.',
  belowRange: 'A maioria das séries ficou abaixo da faixa de reps. Repita esta carga e tente ficar dentro da faixa.',
  fewerReps: 'Você fez menos reps no total do que no treino anterior com esta carga. Repita-a em vez de aumentar.',
  fewerSets: 'Você completou {{done}} de {{target}} séries planejadas com esta carga. Repita-a e tente completar todas.',
  addReps: 'Mantenha a mesma carga e tente adicionar uma rep às séries antes de aumentar o peso.',
};

export const summary: Translation['summary'] = {
  setsAcross: '{{sets}} em {{exercises}}',
  inMinutes: 'em {{minutes}} min',
  volumeSame: 'Volume parecido com o da última vez.',
  volumeUp: 'Volume {{pct}}% maior que da última vez.',
  volumeDown: 'Volume {{pct}}% menor que da última vez.',
  prs: { one: '{{count}} recorde pessoal.', other: '{{count}} recordes pessoais.' },
};

export const notifications: Translation['notifications'] = {
  channelReminders: 'Lembretes',
  channelRest: 'Timer de descanso',
  trainingDayTitle: 'Dia de treino',
  trainingDayBody: '{{name}} está planejado para hoje.',
  weighInTitle: 'Pesagem',
  weighInBody: 'Registre seu peso se quiser acompanhar a tendência.',
  foodLogTitle: 'Diário alimentar',
  foodLogBody: 'Um lembrete rápido para registrar as refeições de hoje, se você estiver acompanhando.',
  restTitle: 'Descanso concluído',
  restBody: 'Pronto para a próxima série.',
};

export const defaults: Translation['defaults'] = {
  workoutName: 'Treino',
  planName: 'Meu plano',
  dayName: 'Dia {{n}}',
  copySuffix: '{{name}} (cópia)',
};
