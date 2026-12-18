import type { Translation } from '../../en';

/** Apple Health settings screen. */
export const health: Translation['health'] = {
  subtitle: 'Optional – standardmäßig aus',
  connect: '{{platform}} verbinden',
  connectDescription: 'Teile Trainings und Körpergewicht zwischen FitFour und Apple Health.',
  whatToSync: 'Was synchronisieren',
  saveWorkouts: {
    title: 'Trainings speichern',
    description: 'Abgeschlossene Einheiten werden als Krafttraining mit Start- und Endzeit gespeichert.',
  },
  saveWeight: {
    title: 'Körpergewicht speichern',
    description: 'In FitFour erfasste Gewichte werden auch in Apple Health gespeichert.',
  },
  readWeight: {
    title: 'Körpergewicht lesen',
    description: 'Wiegungen von smarten Waagen oder anderen Apps werden importiert (eine pro Tag).',
  },
  importNow: 'Gewicht jetzt importieren',
  lastImport: 'Letzter Import: {{date}}',
  notImported: 'Noch nicht importiert.',
  checkedOnOpen: 'Neue Wiegungen werden auch beim Öffnen der App geprüft.',
  privacySection: 'Datenschutz',
  privacyText:
    'Gesundheitsdaten werden nur zwischen FitFour und Apple Health auf diesem Gerät ausgetauscht. Sie werden nie hochgeladen, verkauft oder für Werbung genutzt. Ausschalten stoppt die Synchronisierung; Daten in Apple Health bleiben dort und lassen sich in der Health-App verwalten.',
  openHealthSettings: 'Health-Einstellungen öffnen',
  alerts: {
    connectedTitle: 'Apple Health verbunden',
    importedDays: {
      one: '{{count}} Wiegetag importiert. ',
      other: '{{count}} Wiegetage importiert. ',
    },
    manageAccess: 'Was FitFour lesen und schreiben darf, kannst du jederzeit in der Health-App → Profil → Apps → FitFour ändern.',
    couldNotConnect: 'Verbindung fehlgeschlagen',
    importFinished: 'Import abgeschlossen',
    importedNewDays: {
      one: '{{count}} neuer Wiegetag importiert.',
      other: '{{count}} neue Wiegetage importiert.',
    },
    noNewWeighIns: 'Keine neuen Wiegungen gefunden. Tage, die du schon in FitFour erfasst hast, bleiben unverändert.',
    importFailed: 'Import fehlgeschlagen',
  },
};
