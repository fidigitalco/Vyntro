import type { Translation } from '../en';

/** Starter plan names, descriptions and day names. */
export const templates: Translation['templates'] = {
  plans: {
    fb2: { name: 'Całe ciało · 2 dni', description: 'Dwa treningi całego ciała w tygodniu. Prosty, trwały start.' },
    fb3: { name: 'Całe ciało · 3 dni', description: 'Trzy treningi całego ciała z dniem przerwy między nimi. Świetne dla początkujących.' },
    ul4: { name: 'Góra / Dół · 4 dni', description: 'Każdy mięsień trenowany dwa razy w tygodniu: dwa dni góry i dwa dni dołu.' },
    bw3: { name: 'Masa ciała · 3 dni', description: 'Treningi całego ciała z minimum sprzętu. Dodawaj powtórzenia, potem trudniejsze warianty.' },
    db3: { name: 'Hantle całe ciało · 3 dni', description: 'Trzy treningi całego ciała tylko z hantlami i ławką.' },
    ppl3: { name: 'Push / Pull / Legs · 3 dni', description: 'Każdy trening skupia się na jednym wzorcu ruchu. Każdy mięsień raz w tygodniu.' },
    pplul5: { name: 'PPL + Góra/Dół · 5 dni', description: 'Push, pull i legs, a potem dzień góry i dołu. Dla doświadczonych.' },
  },
  days: {
    fullBodyA: 'Całe ciało A',
    fullBodyB: 'Całe ciało B',
    fullBodyC: 'Całe ciało C',
    upperA: 'Góra A',
    upperB: 'Góra B',
    lowerA: 'Dół A',
    lowerB: 'Dół B',
    bodyweightA: 'Masa ciała A',
    bodyweightB: 'Masa ciała B',
    bodyweightC: 'Masa ciała C',
    dumbbellA: 'Hantle A',
    dumbbellB: 'Hantle B',
    dumbbellC: 'Hantle C',
    push: 'Push',
    pull: 'Pull',
    legs: 'Legs',
    upper: 'Góra',
    lower: 'Dół',
  },
};
