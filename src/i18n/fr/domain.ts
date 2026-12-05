import type { Translation } from '../en';

/** Text produced by domain logic: progression explanations, workout summaries, PRs, notifications. */
export const progression: Translation['progression'] = {
  noHistory: "Aucune séance précédente. Choisis une charge que tu peux soulever {{repMin}} à {{repMax}} fois avec un bon contrôle.",
  topRangeHighEffort:
    "Tu as atteint le haut de ta plage de répétitions, mais avec un effort quasi maximal. Garde cette charge jusqu’à ce qu’elle soit plus facile.",
  topRange: "La dernière fois, tu as atteint le haut de ta plage de répétitions sur toutes les séries.",
  topRangeAssisted: "La dernière fois, tu as atteint le haut de ta plage de répétitions sur toutes les séries. Essaie avec un peu moins d’assistance.",
  twoSessionsBelow: "Deux séances de suite surtout sous ta plage cible avec cette charge. Une petite baisse peut t’aider à revenir dans la plage.",
  belowRange: "La plupart des séries étaient sous ta plage de répétitions. Garde cette charge et vise à rester dans la plage.",
  fewerReps: "Tu as fait moins de répétitions au total que la séance précédente avec cette charge. Répète-la plutôt que d’ajouter du poids.",
  fewerSets: "Tu as terminé {{done}} séries sur {{target}} prévues avec cette charge. Répète-la et vise à toutes les terminer.",
  addReps: "Garde la même charge et essaie d’ajouter une répétition à tes séries avant d’augmenter le poids.",
};

export const summary: Translation['summary'] = {
  setsAcross: "{{sets}} sur {{exercises}}",
  inMinutes: "en {{minutes}} min",
  volumeSame: "Volume à peu près identique à la dernière fois.",
  volumeUp: "Volume en hausse de {{pct}} % par rapport à la dernière fois.",
  volumeDown: "Volume en baisse de {{pct}} % par rapport à la dernière fois.",
  prs: { one: "{{count}} record personnel.", other: "{{count}} records personnels." },
};

export const notifications: Translation['notifications'] = {
  channelReminders: "Rappels",
  channelRest: "Minuteur de repos",
  trainingDayTitle: "Jour d’entraînement",
  trainingDayBody: "{{name}} est prévu aujourd’hui.",
  weighInTitle: "Pesée",
  weighInBody: "Note ton poids si tu veux suivre la tendance.",
  foodLogTitle: "Journal alimentaire",
  foodLogBody: "Petit rappel pour noter tes repas du jour, si tu fais le suivi.",
  restTitle: "Repos terminé",
  restBody: "Prêt pour ta prochaine série.",
};

export const defaults: Translation['defaults'] = {
  workoutName: "Séance",
  planName: "Mon programme",
  dayName: "Jour {{n}}",
  copySuffix: "{{name}} (copie)",
};
