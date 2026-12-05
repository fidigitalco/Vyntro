import type { Translation } from '../en';

/** Starter plan names, descriptions and day names. */
export const templates: Translation['templates'] = {
  plans: {
    fb2: { name: 'Усе тіло · 2 дні', description: 'Два тренування на все тіло на тиждень. Простий і реальний старт.' },
    fb3: { name: 'Усе тіло · 3 дні', description: 'Три тренування на все тіло з днем відпочинку між ними. Чудово для початківців.' },
    ul4: { name: 'Верх / Низ · 4 дні', description: 'Кожен мʼяз двічі на тиждень: два дні на верх і два на низ.' },
    bw3: { name: 'Власна вага · 3 дні', description: 'Тренування на все тіло з мінімумом обладнання. Додавайте повторення, потім складніші варіанти.' },
    db3: { name: 'Гантелі на все тіло · 3 дні', description: 'Три тренування на все тіло лише з гантелями та лавою.' },
    ppl3: { name: 'Push / Pull / Legs · 3 дні', description: 'Кожне тренування присвячене одному типу руху. Кожен мʼяз — раз на тиждень.' },
    pplul5: { name: 'PPL + Верх/Низ · 5 днів', description: 'Жими, тяги й ноги, потім день на верх і день на низ. Для досвідчених.' },
  },
  days: {
    fullBodyA: 'Усе тіло A',
    fullBodyB: 'Усе тіло B',
    fullBodyC: 'Усе тіло C',
    upperA: 'Верх A',
    upperB: 'Верх B',
    lowerA: 'Низ A',
    lowerB: 'Низ B',
    bodyweightA: 'Власна вага A',
    bodyweightB: 'Власна вага B',
    bodyweightC: 'Власна вага C',
    dumbbellA: 'Гантелі A',
    dumbbellB: 'Гантелі B',
    dumbbellC: 'Гантелі C',
    push: 'Push',
    pull: 'Pull',
    legs: 'Legs',
    upper: 'Верх',
    lower: 'Низ',
  },
};
