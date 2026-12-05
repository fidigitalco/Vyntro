import type { Translation } from '../en';

/** Starter plan names, descriptions and day names. */
export const templates: Translation['templates'] = {
  plans: {
    fb2: { name: "Full body · 2 jours", description: "Deux séances full body par semaine. Un point de départ simple et durable." },
    fb3: { name: "Full body · 3 jours", description: "Trois séances full body avec un jour de repos entre chacune. Idéal pour débuter." },
    ul4: { name: "Haut / Bas · 4 jours", description: "Chaque muscle travaillé deux fois par semaine, avec deux jours haut et deux jours bas." },
    bw3: { name: "Poids du corps · 3 jours", description: "Séances full body avec peu ou pas de matériel. Ajoute des répétitions, puis des variantes plus dures." },
    db3: { name: "Full body haltères · 3 jours", description: "Trois séances full body avec seulement des haltères et un banc." },
    ppl3: { name: "Push / Pull / Legs · 3 jours", description: "Chaque séance cible un type de mouvement. Chaque muscle travaillé une fois par semaine." },
    pplul5: { name: "PPL + Haut/Bas · 5 jours", description: "Push, pull et legs, puis un jour haut et un jour bas. Pour pratiquants expérimentés." },
  },
  days: {
    fullBodyA: "Full body A",
    fullBodyB: "Full body B",
    fullBodyC: "Full body C",
    upperA: "Haut A",
    upperB: "Haut B",
    lowerA: "Bas A",
    lowerB: "Bas B",
    bodyweightA: "Poids du corps A",
    bodyweightB: "Poids du corps B",
    bodyweightC: "Poids du corps C",
    dumbbellA: "Haltères A",
    dumbbellB: "Haltères B",
    dumbbellC: "Haltères C",
    push: "Push",
    pull: "Pull",
    legs: "Legs",
    upper: "Haut",
    lower: "Bas",
  },
};
