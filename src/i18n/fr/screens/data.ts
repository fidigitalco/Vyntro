import type { Translation } from '../../en';

/** Data & backup settings screen. */
export const data: Translation['data'] = {
  title: "Données et sauvegarde",
  intro:
    "Tes données sont uniquement sur cet appareil. Exporte régulièrement une sauvegarde et garde-la en lieu sûr (Fichiers, iCloud Drive, Google Drive, e-mail).",
  backup: {
    section: "Sauvegarde",
    export: "Exporter une sauvegarde",
    restore: "Restaurer une sauvegarde",
    note: "Les sauvegardes incluent ton profil, tes programmes, séances, mensurations et ton journal alimentaire. Les photos de progrès ne sont pas incluses et restent sur cet appareil.",
  },
  icloud: {
    section: "Sauvegarde iCloud",
    frequency: "Sauvegarde automatique",
    off: "Désactivée",
    daily: "Quotidienne",
    weekly: "Hebdomadaire",
    monthly: "Mensuelle",
    lastBackup: "Dernière sauvegarde : {{date}}",
    never: "Aucune sauvegarde iCloud",
    backupNow: "Sauvegarder sur iCloud",
    done: "Enregistré sur iCloud Drive.",
    unavailable: "Connecte-toi à iCloud et active iCloud Drive dans les Réglages iOS pour utiliser cette option.",
    note: "Les sauvegardes sont enregistrées dans Fichiers → iCloud Drive → FitFour, et les {{count}} plus récentes sont conservées. Elles se lancent à l’ouverture de l’app. Pour restaurer, touche « Restaurer une sauvegarde » et choisis un fichier dans ce dossier.",
  },
  gdrive: {
    section: "Sauvegarde Google Drive",
    intro: "Enregistre tes sauvegardes sur ton propre Google Drive. FitFour ne voit que les fichiers qu’il y crée.",
    connect: "Connecter Google Drive",
    connected: "Google Drive connecté",
    connectedAs: "Connecté : {{email}}",
    backupNow: "Sauvegarder sur Google Drive",
    restore: "Restaurer depuis Google Drive",
    done: "Enregistré sur Google Drive.",
    noBackup: "Il n’y a pas encore de sauvegarde FitFour sur ton Google Drive.",
    disconnect: "Déconnecter",
    disconnectConfirm: {
      title: "Déconnecter Google Drive ?",
      message: "Les sauvegardes automatiques sur Google Drive s’arrêtent. Celles déjà présentes restent dans Drive.",
    },
    note: "Les sauvegardes sont enregistrées dans le dossier « FitFour » de ton Google Drive, et les {{count}} plus récentes sont conservées. Elles se lancent à l’ouverture de l’app.",
  },
  csv: {
    section: "Export tableur",
    workouts: "Séances",
    workoutsSubtitle: "Chaque série terminée",
    bodyWeight: "Poids",
    foodDiary: "Journal alimentaire",
  },
  danger: {
    section: "Zone de danger",
    deleteAll: "Supprimer toutes les données",
  },
  restoreConfirm: {
    title: "Restaurer cette sauvegarde ?",
    message:
      "Du {{date}} : {{workouts}} séances, {{plans}} programmes, {{weighIns}} pesées, {{foodEntries}} entrées alimentaires.\n\nCela remplace toutes les données actuelles de cet appareil (les photos de progrès sont conservées).",
    confirm: "Remplacer mes données",
  },
  restored: {
    title: "Restauré",
    message: "Tes données ont été restaurées.",
  },
  wipeConfirm: {
    title: "Supprimer toutes les données ?",
    message:
      "Supprime ton profil, tes séances, programmes, mensurations, photos et journal alimentaire de cet appareil. Action irréversible. Pense à exporter une sauvegarde avant.",
    confirm: "Tout supprimer",
  },
};
