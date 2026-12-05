import type { Translation } from '../../en';

export const progress: Translation['progress'] = {
  title: 'Progresso',
  consistency: {
    title: 'Constância',
    subtitle: 'Treinos concluídos por semana · meta {{target}}',
    emptyTitle: 'Nenhum treino ainda',
    emptyBody: 'Sua constância semanal aparecerá após o primeiro treino concluído.',
    workoutsChart: 'Treinos por semana nas últimas 8 semanas',
    setsLabel: 'Séries válidas por semana',
    setsChart: 'Séries válidas por semana nas últimas 8 semanas',
  },
  balance: {
    title: 'Equilíbrio do treino',
    subtitle: 'Séries diretas por grupo muscular nesta semana',
    empty: 'Nenhuma série registrada nesta semana ainda.',
    item: '{{muscle}} {{sets}}',
    open: 'Abrir equilíbrio do treino',
  },
  strength: {
    title: 'Força',
    subtitle: 'Exercícios que você registrou',
    empty: 'O histórico de força aparece quando você registra treinos.',
    row: { one: '{{count}} treino · último em {{date}}', other: '{{count}} treinos · último em {{date}}' },
  },
  bodyWeight: {
    title: 'Peso corporal',
    subtitle: 'Seus registros — sem estimativas.',
    emptyTitle: 'Nenhuma pesagem ainda',
    emptyBody: 'Registre seu peso algumas vezes por semana para ver uma tendência confiável.',
    log: 'Registrar peso corporal',
    latest: 'Mais recente · {{date}}',
    change: 'Variação · {{range}}',
    chartRange: 'Período do gráfico',
    proRanges: 'Períodos de 90 dias e total',
    chart: 'Tendência do peso corporal',
    showAll: { one: 'Mostrar {{count}} registro', other: 'Mostrar todos os {{count}} registros' },
  },
  body: {
    title: 'Corpo',
    measurements: 'Medidas',
    measurementsSubtitle: 'Cintura, peito, quadril, braços, coxas, panturrilhas',
    photos: 'Fotos de progresso',
    photosSubtitle: 'Privadas, salvas apenas neste dispositivo',
  },
};
