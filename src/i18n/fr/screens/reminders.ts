import type { Translation } from '../../en';

/** Reminders settings screen. */
export const reminders: Translation['reminders'] = {
  time: "Heure",
  title: "Rappels",
  subtitle: "Tous facultatifs. Notifications locales uniquement.",
  hour: "Heure",
  minute: "Minute",
  workouts: {
    section: "Séances",
    title: "Rappel jour d’entraînement",
    description: "Les jours où ton programme actuel prévoit une séance.",
  },
  weighIn: {
    section: "Pesée",
    title: "Rappel de pesée",
    description: "Chaque jour, ou une fois par semaine le jour de ton choix.",
    daily: "Chaque jour",
  },
  nutrition: {
    section: "Nutrition",
    title: "Rappel journal alimentaire",
    description: "Un petit rappel quotidien pour noter tes repas, si tu fais le suivi.",
  },
  footer:
    "Les rappels sont informatifs et faciles à désactiver. Le minuteur de repos peut aussi te prévenir quand l’app est en arrière-plan, une fois les notifications autorisées.",
  permission: {
    title: "Notifications désactivées",
    message: "Autorise les notifications de FitFour dans Réglages pour utiliser les rappels.",
  },
};
