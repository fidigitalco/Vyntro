import type { Translation } from '../../en';

export const progress: Translation['progress'] = {
  title: "Progrès",
  consistency: {
    title: "Régularité",
    subtitle: "Séances terminées par semaine · objectif {{target}}",
    emptyTitle: "Aucune séance",
    emptyBody: "Ta régularité hebdo apparaîtra après ta première séance terminée.",
    workoutsChart: "Séances par semaine sur les 8 dernières semaines",
    setsLabel: "Séries effectives par semaine",
    setsChart: "Séries effectives par semaine sur les 8 dernières semaines",
  },
  balance: {
    title: "Équilibre d’entraînement",
    subtitle: "Séries directes par groupe musculaire cette semaine",
    empty: "Aucune série notée cette semaine.",
    item: "{{muscle}} {{sets}}",
    open: "Ouvrir l’équilibre d’entraînement",
  },
  strength: {
    title: "Force",
    subtitle: "Exercices que tu as faits",
    empty: "L’historique de force apparaît dès que tu notes des séances.",
    row: { one: "{{count}} séance · dernière le {{date}}", other: "{{count}} séances · dernière le {{date}}" },
  },
  bodyWeight: {
    title: "Poids",
    subtitle: "Tes pesées notées — aucune estimation.",
    emptyTitle: "Aucune pesée",
    emptyBody: "Pèse-toi quelques fois par semaine pour voir une tendance fiable.",
    log: "Noter mon poids",
    latest: "Dernière · {{date}}",
    change: "Évolution · {{range}}",
    chartRange: "Période du graphique",
    proRanges: "Périodes 90 jours et tout",
    chart: "Tendance du poids",
    showAll: { one: "Afficher {{count}} entrée", other: "Afficher les {{count}} entrées" },
  },
  body: {
    title: "Corps",
    measurements: "Mensurations",
    measurementsSubtitle: "Taille, poitrine, hanches, bras, cuisses, mollets",
    photos: "Photos de progrès",
    photosSubtitle: "Privées, stockées uniquement sur cet appareil",
  },
};
