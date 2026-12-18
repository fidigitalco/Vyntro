import type { Translation } from '../../en';

/** Data & backup settings screen. */
export const data: Translation['data'] = {
  title: 'Daten & Backup',
  intro:
    'Deine Daten liegen nur auf diesem Gerät. Exportiere regelmäßig ein Backup und bewahre es sicher auf (Dateien, iCloud Drive, Google Drive, E-Mail).',
  backup: {
    section: 'Backup',
    export: 'Backup exportieren',
    restore: 'Aus Backup wiederherstellen',
    note: 'Backups enthalten Profil, Pläne, Trainings, Körpermaße und Ernährungstagebuch. Fortschrittsfotos sind nicht enthalten und bleiben auf diesem Gerät.',
  },
  icloud: {
    section: 'iCloud-Backup',
    frequency: 'Automatisches Backup',
    off: 'Aus',
    daily: 'Täglich',
    weekly: 'Wöchentlich',
    monthly: 'Monatlich',
    lastBackup: 'Letztes Backup: {{date}}',
    never: 'Noch kein iCloud-Backup',
    backupNow: 'Jetzt in iCloud sichern',
    done: 'In iCloud Drive gespeichert.',
    unavailable: 'Melde dich bei iCloud an und aktiviere iCloud Drive in den iOS-Einstellungen, um das zu nutzen.',
    note: 'Backups werden unter Dateien → iCloud Drive → FitFour gespeichert, die neuesten {{count}} werden behalten. Sie laufen, wenn du die App öffnest. Zum Wiederherstellen tippe auf „Aus Backup wiederherstellen“ und wähle eine Datei aus diesem Ordner.',
  },
  gdrive: {
    section: 'Google-Drive-Backup',
    intro: 'Speichere Backups in deinem eigenen Google Drive. FitFour sieht dort nur die Dateien, die es selbst erstellt.',
    connect: 'Google Drive verbinden',
    connected: 'Google Drive verbunden',
    connectedAs: 'Verbunden: {{email}}',
    backupNow: 'Jetzt in Google Drive sichern',
    restore: 'Aus Google Drive wiederherstellen',
    done: 'In Google Drive gespeichert.',
    noBackup: 'In deinem Google Drive gibt es noch kein FitFour-Backup.',
    disconnect: 'Trennen',
    disconnectConfirm: {
      title: 'Google Drive trennen?',
      message: 'Automatische Backups in Google Drive werden beendet. Bereits vorhandene Backups bleiben dort.',
    },
    note: 'Backups werden im Ordner „FitFour“ in deinem Google Drive gespeichert, die neuesten {{count}} werden behalten. Sie laufen, wenn du die App öffnest.',
  },
  csv: {
    section: 'Tabellen-Export',
    workouts: 'Trainings',
    workoutsSubtitle: 'Jeder abgeschlossene Satz',
    bodyWeight: 'Körpergewicht',
    foodDiary: 'Ernährungstagebuch',
  },
  danger: {
    section: 'Gefahrenzone',
    deleteAll: 'Alle Daten löschen',
  },
  restoreConfirm: {
    title: 'Dieses Backup wiederherstellen?',
    message:
      'Vom {{date}}: {{workouts}} Trainings, {{plans}} Pläne, {{weighIns}} Wiegungen, {{foodEntries}} Ernährungseinträge.\n\nDas ersetzt alle aktuellen Daten auf diesem Gerät (Fortschrittsfotos bleiben erhalten).',
    confirm: 'Daten ersetzen',
  },
  restored: {
    title: 'Wiederhergestellt',
    message: 'Deine Daten wurden wiederhergestellt.',
  },
  wipeConfirm: {
    title: 'Alle Daten löschen?',
    message:
      'Löscht Profil, Trainings, Pläne, Körpermaße, Fotos und Ernährungstagebuch von diesem Gerät. Das kann nicht rückgängig gemacht werden. Exportiere am besten vorher ein Backup.',
    confirm: 'Alles löschen',
  },
};
