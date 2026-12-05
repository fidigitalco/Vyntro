import type { Translation } from '../../en';

export const insights: Translation['insights'] = {
  title: 'Insights',
  subtitle: 'Com base nos seus próprios dados registrados.',
  weekTargetMet: {
    one: 'Você completou {{count}} treino esta semana — sua meta semanal foi atingida.',
    other: 'Você completou {{count}} treinos esta semana — sua meta semanal foi atingida.',
  },
  weekBehind: '{{done}} de {{target}} treinos planejados feitos esta semana.',
  manyTrainingDays: 'Você treinou em {{count}} dos últimos 7 dias. Dias de descanso planejados fazem parte da maioria dos programas.',
  proteinBelow: {
    one: 'A proteína ficou abaixo da meta no último {{count}} dia registrado.',
    other: 'A proteína ficou abaixo da meta nos últimos {{count}} dias registrados.',
  },
  proteinMet: {
    one: 'Você atingiu a meta de proteína no último {{count}} dia registrado.',
    other: 'Você atingiu a meta de proteína em cada um dos últimos {{count}} dias registrados.',
  },
  lowVolume: 'Você registrou menos séries diretas para {{muscle}} esta semana ({{sets}}).',
  strengthUp: '{{exercise}}: 1RM estimado subiu {{pct}}% em {{weeks}} semanas.',
  stalled: '{{exercise}}: mesma carga máxima por 3 treinos. A sugestão de próxima meta mostra como continuar progredindo.',
  weightChange: 'Peso corporal {{change}} em {{days}} dias.',
  weightStable: 'Peso corporal estável em {{days}} dias.',
  empty: 'Registre alguns treinos e refeições — os insights aparecem quando houver dados suficientes.',
  openReport: 'Abrir relatório semanal',
};
