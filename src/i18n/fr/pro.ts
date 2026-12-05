import type { Translation } from '../en';

/** Pro features, subscription disclosure and the paywall screen. */
export const pro: Translation['pro'] = {
  features: {
    plans: { title: "Programmes illimités", description: "La version gratuite inclut {{limit}} programme actif." },
    history: { title: "Historique complet", description: "Vois toutes tes séances enregistrées. La version gratuite affiche les {{days}} derniers jours ; les anciennes restent sauvegardées." },
    ai: { title: "Plus de requêtes IA", description: "Bien plus de questions au coach IA et d’analyses de repas chaque mois." },
    photos: { title: "Plus de photos de progrès", description: "Garde un long historique photo de ta progression." },
    measurements: { title: "Mensurations illimitées", description: "Note tes mensurations aussi souvent que tu veux." },
    stats: { title: "Statistiques avancées et bilan", description: "Volume par muscle, tendances de force, graphiques plus longs et bilan hebdo détaillé." },
    templates: { title: "Plus de modèles de programmes", description: "Push/Pull/Legs, split 5 jours et programmes 100 % haltères." },
    compare: { title: "Comparer mesures et photos", description: "Compare deux dates côte à côte." },
    csv: { title: "Export CSV", description: "Exports de tes séances, poids et nutrition, prêts pour un tableur." },
  },
  disclosure:
    "Les abonnements mensuels et annuels se renouvellent automatiquement sauf annulation au moins 24 heures avant la fin de la période en cours. Le renouvellement est facturé dans les 24 heures précédant la fin de la période. Gère ou annule à tout moment dans les réglages de ton compte App Store ou Google Play. L’accès à vie est un achat unique. Si Pro prend fin, rien n’est supprimé : toutes tes données restent sur cet appareil et les limites gratuites s’appliquent de nouveau.",
};
