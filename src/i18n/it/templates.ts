import type { Translation } from '../en';

/** Starter plan names, descriptions and day names. */
export const templates: Translation['templates'] = {
  plans: {
    fb2: { name: 'Total Body · 2 giorni', description: 'Due sessioni total body a settimana. Un punto di partenza semplice e sostenibile.' },
    fb3: { name: 'Total Body · 3 giorni', description: 'Tre sessioni total body con un giorno di riposo tra l’una e l’altra. Ideale per principianti.' },
    ul4: { name: 'Upper / Lower · 4 giorni', description: 'Ogni muscolo allenato due volte a settimana con due giorni upper e due lower.' },
    bw3: { name: 'Corpo libero · 3 giorni', description: 'Sessioni total body con poca o nessuna attrezzatura. Aggiungi ripetizioni, poi varianti più difficili.' },
    db3: { name: 'Total Body manubri · 3 giorni', description: 'Tre sessioni total body con solo manubri e una panca.' },
    ppl3: { name: 'Push / Pull / Legs · 3 giorni', description: 'Ogni sessione si concentra su uno schema di movimento. Ogni muscolo allenato una volta a settimana.' },
    pplul5: { name: 'PPL + Upper/Lower · 5 giorni', description: 'Push, pull e legs, seguiti da un giorno upper e uno lower. Per chi ha esperienza.' },
  },
  days: {
    fullBodyA: 'Total Body A',
    fullBodyB: 'Total Body B',
    fullBodyC: 'Total Body C',
    upperA: 'Upper A',
    upperB: 'Upper B',
    lowerA: 'Lower A',
    lowerB: 'Lower B',
    bodyweightA: 'Corpo libero A',
    bodyweightB: 'Corpo libero B',
    bodyweightC: 'Corpo libero C',
    dumbbellA: 'Manubri A',
    dumbbellB: 'Manubri B',
    dumbbellC: 'Manubri C',
    push: 'Push',
    pull: 'Pull',
    legs: 'Legs',
    upper: 'Upper',
    lower: 'Lower',
  },
};
