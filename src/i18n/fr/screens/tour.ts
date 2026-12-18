import type { Translation } from '../../en';

export const tour: Translation['tour'] = {
  next: "Suivant",
  finish: "C’est parti",
  skip: "Passer",
  progress: "Étape {{step}} sur {{total}}",
  replay: "Visite de l’app",
  replaySubtitle: "Revoir la visite guidée",
  steps: {
    welcome: {
      title: "Bienvenue dans FitFour",
      body: "Une visite rapide des cinq sections. Environ 30 secondes.",
    },
    insights: {
      title: "Aujourd’hui : ta journée en un coup d’œil",
      body: "La séance du jour, ton prochain objectif de progression, protéines, eau et analyses calculées à partir de tes données.",
    },
    train: {
      title: "Entraînement : programmes et séances",
      body: "Choisis un programme de départ ou crée le tien, puis lance une séance. La bibliothèque d’exercices et ton historique sont aussi ici.",
    },
    workout: {
      title: "Noter une séance",
      body: "Saisis le poids et les répétitions, puis coche chaque série. Le minuteur de repos démarre tout seul, et la carte d’objectif suggère une progression prudente d’après ta dernière séance.",
    },
    progress: {
      title: "Progrès : vois ce qui change",
      body: "Équilibre par groupe musculaire, tendances de force, poids, mensurations, photos de progrès et ton bilan hebdo.",
    },
    nutrition: {
      title: "Nutrition : les protéines d’abord",
      body: "Note tes repas, vois combien de protéines il te reste aujourd’hui et suis ton hydratation.",
    },
    profile: {
      title: "Profil : tes réglages",
      body: "Change la langue, les unités et les objectifs, règle les rappels, connecte Apple Santé, sauvegarde tes données et gère Pro. Tu peux revoir cette visite ici.",
    },
    done: {
      title: "Tout est prêt",
      body: "Commence par choisir un programme dans Entraînement. Tes données restent privées sur cet appareil.",
    },
  },
};
