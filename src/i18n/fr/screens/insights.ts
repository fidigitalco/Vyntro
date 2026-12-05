import type { Translation } from '../../en';

export const insights: Translation['insights'] = {
  title: "Analyses",
  subtitle: "D’après tes propres données.",
  weekTargetMet: {
    one: "Tu as fait {{count}} séance cette semaine — ton objectif hebdo est atteint.",
    other: "Tu as fait {{count}} séances cette semaine — ton objectif hebdo est atteint.",
  },
  weekBehind: "{{done}} séances sur {{target}} prévues faites cette semaine.",
  manyTrainingDays: "Tu t’es entraîné {{count}} jours sur les 7 derniers. Les jours de repos font partie de la plupart des programmes.",
  proteinBelow: {
    one: "Tes protéines étaient sous ton objectif sur le dernier jour noté ({{count}}).",
    other: "Tes protéines étaient sous ton objectif les {{count}} derniers jours notés.",
  },
  proteinMet: {
    one: "Tu as atteint ton objectif de protéines sur le dernier jour noté ({{count}}).",
    other: "Tu as atteint ton objectif de protéines chacun des {{count}} derniers jours notés.",
  },
  lowVolume: "Tu as fait moins de séries directes pour {{muscle}} cette semaine ({{sets}}).",
  strengthUp: "{{exercise}} : 1RM estimé en hausse de {{pct}} % sur {{weeks}} semaines.",
  stalled: "{{exercise}} : même charge max sur 3 séances. La suggestion d’objectif suivant montre comment continuer à progresser.",
  weightChange: "Poids : {{change}} sur {{days}} jours.",
  weightStable: "Poids stable sur {{days}} jours.",
  empty: "Note quelques séances et repas — les analyses apparaissent dès qu’il y a assez de données.",
  openReport: "Ouvrir le bilan hebdo",
};
