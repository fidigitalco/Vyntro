import type { Translation } from '../../en';

/** Apple Health settings screen. */
export const health: Translation['health'] = {
  subtitle: "Facultatif — désactivé par défaut",
  connect: "Connecter {{platform}}",
  connectDescription: "Partage séances et poids entre FitFour et Apple Santé.",
  whatToSync: "Quoi synchroniser",
  saveWorkouts: {
    title: "Enregistrer les séances",
    description: "Les séances terminées sont enregistrées comme Musculation avec leur heure de début et de fin.",
  },
  saveWeight: {
    title: "Enregistrer le poids",
    description: "Les poids notés dans FitFour sont aussi enregistrés dans Apple Santé.",
  },
  readWeight: {
    title: "Lire le poids",
    description: "Les pesées des balances connectées ou d’autres apps sont importées (une par jour).",
  },
  importNow: "Importer le poids",
  lastImport: "Dernier import : {{date}}",
  notImported: "Pas encore importé.",
  checkedOnOpen: "Les nouvelles pesées sont aussi vérifiées à l’ouverture de l’app.",
  privacySection: "Confidentialité",
  privacyText:
    "Les données de santé circulent uniquement entre FitFour et Apple Santé sur cet appareil. Elles ne sont jamais envoyées en ligne, vendues ni utilisées pour la publicité. Désactiver cette option arrête la synchro ; les données déjà dans Apple Santé y restent et se gèrent dans l’app Santé.",
  openHealthSettings: "Ouvrir les réglages de Santé",
  alerts: {
    connectedTitle: "Apple Santé connecté",
    importedDays: {
      one: "{{count}} jour de pesée importé. ",
      other: "{{count}} jours de pesée importés. ",
    },
    manageAccess: "Tu peux changer à tout moment ce que FitFour peut lire et écrire dans l’app Santé → Profil → Apps → FitFour.",
    couldNotConnect: "Connexion impossible",
    importFinished: "Import terminé",
    importedNewDays: {
      one: "{{count}} nouveau jour de pesée importé.",
      other: "{{count}} nouveaux jours de pesée importés.",
    },
    noNewWeighIns: "Aucune nouvelle pesée trouvée. Les jours déjà notés dans FitFour restent inchangés.",
    importFailed: "Échec de l’import",
  },
};
