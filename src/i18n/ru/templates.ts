import type { Translation } from '../en';

/** Starter plan names, descriptions and day names. */
export const templates: Translation['templates'] = {
  plans: {
    fb2: { name: 'Всё тело · 2 дня', description: 'Две тренировки на всё тело в неделю. Простой и посильный старт.' },
    fb3: { name: 'Всё тело · 3 дня', description: 'Три тренировки на всё тело с днём отдыха между ними. Отлично подходит новичкам.' },
    ul4: { name: 'Верх / низ · 4 дня', description: 'Каждая мышца тренируется дважды в неделю: два дня на верх тела и два на низ.' },
    bw3: {
      name: 'Собственный вес · 3 дня',
      description: 'Тренировки на всё тело с минимумом оборудования или без него. Добавляйте повторения, затем переходите к более сложным вариантам.',
    },
    db3: { name: 'Всё тело с гантелями · 3 дня', description: 'Три тренировки на всё тело только с гантелями и скамьёй.' },
    ppl3: {
      name: 'Push / Pull / Legs · 3 дня',
      description: 'Каждая тренировка посвящена одному типу движений. Каждая мышца тренируется раз в неделю.',
    },
    pplul5: {
      name: 'PPL + верх/низ · 5 дней',
      description: 'Жимы, тяги и ноги, затем день на верх и день на низ тела. Для опытных атлетов.',
    },
  },
  days: {
    fullBodyA: 'Всё тело A',
    fullBodyB: 'Всё тело B',
    fullBodyC: 'Всё тело C',
    upperA: 'Верх A',
    upperB: 'Верх B',
    lowerA: 'Низ A',
    lowerB: 'Низ B',
    bodyweightA: 'Собственный вес A',
    bodyweightB: 'Собственный вес B',
    bodyweightC: 'Собственный вес C',
    dumbbellA: 'Гантели A',
    dumbbellB: 'Гантели B',
    dumbbellC: 'Гантели C',
    push: 'Push (жимы)',
    pull: 'Pull (тяги)',
    legs: 'Legs (ноги)',
    upper: 'Верх',
    lower: 'Низ',
  },
};
