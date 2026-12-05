import type { Translation } from '../../en';

export const measurements: Translation['measurements'] = {
  title: "Mensurations",
  subtitle: "Mesures prises toi-même au mètre ruban",
  logToday: "Noter aujourd’hui",
  fillHint: "Remplis celles que tu as mesurées. Mesure au même endroit et à la même heure pour pouvoir comparer.",
  save: "Enregistrer",
  history: "Historique",
  historyCount: { one: "{{count}} jour de mesures", other: "{{count}} jours de mesures" },
  empty: "Aucune mesure pour l’instant.",
  deleteDay: "Supprimer le {{date}}",
  deleteConfirm: "Supprimer les mesures du {{date}} ?",
  siteValue: "{{site}} {{value}}",
  compareTitle: "Comparer et tendances",
  gateTitle: "Comparaison des mesures",
  gateDescription: "Compare deux dates côte à côte et vois la tendance de chaque zone.",
  needTwo: "Note au moins deux jours pour comparer.",
  from: "Du",
  to: "Au",
  trend: "Tendance : {{site}}",
  freeCount: {
    one: "{{count}} jour de mesures sur {{limit}} en version gratuite",
    other: "{{count}} jours de mesures sur {{limit}} en version gratuite",
  },
  limitTitle: "Limite de mesures atteinte",
  limitBody: "La version gratuite inclut {{limit}} jours de mesures. Tes mesures enregistrées restent. Passe à Pro pour des mesures illimitées, ou supprime un ancien jour.",
};
