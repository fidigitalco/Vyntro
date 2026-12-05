import type { Translation } from '../en';

/** Starter plan names, descriptions and day names. */
export const templates: Translation['templates'] = {
  plans: {
    fb2: { name: 'Corpo inteiro · 2 dias', description: 'Dois treinos de corpo inteiro por semana. Um começo simples e sustentável.' },
    fb3: { name: 'Corpo inteiro · 3 dias', description: 'Três treinos de corpo inteiro com um dia de descanso entre eles. Ótimo para iniciantes.' },
    ul4: { name: 'Superior / Inferior · 4 dias', description: 'Cada músculo treinado duas vezes por semana, em dois dias de superior e dois de inferior.' },
    bw3: { name: 'Peso corporal · 3 dias', description: 'Treinos de corpo inteiro com pouco ou nenhum equipamento. Aumente as reps e depois as variações.' },
    db3: { name: 'Halteres corpo inteiro · 3 dias', description: 'Três treinos de corpo inteiro usando só halteres e um banco.' },
    ppl3: { name: 'Push / Pull / Legs · 3 dias', description: 'Cada treino foca em um padrão de movimento. Cada músculo treinado uma vez por semana.' },
    pplul5: { name: 'PPL + Superior/Inferior · 5 dias', description: 'Push, pull e legs, seguidos de um dia de superior e um de inferior. Para quem já tem experiência.' },
  },
  days: {
    fullBodyA: 'Corpo inteiro A',
    fullBodyB: 'Corpo inteiro B',
    fullBodyC: 'Corpo inteiro C',
    upperA: 'Superior A',
    upperB: 'Superior B',
    lowerA: 'Inferior A',
    lowerB: 'Inferior B',
    bodyweightA: 'Peso corporal A',
    bodyweightB: 'Peso corporal B',
    bodyweightC: 'Peso corporal C',
    dumbbellA: 'Halteres A',
    dumbbellB: 'Halteres B',
    dumbbellC: 'Halteres C',
    push: 'Push',
    pull: 'Pull',
    legs: 'Legs',
    upper: 'Superior',
    lower: 'Inferior',
  },
};
