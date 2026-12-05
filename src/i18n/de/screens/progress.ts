import type { Translation } from '../../en';

export const progress: Translation['progress'] = {
  title: 'Fortschritt',
  consistency: {
    title: 'Regelmäßigkeit',
    subtitle: 'Abgeschlossene Trainings pro Woche · Ziel {{target}}',
    emptyTitle: 'Noch keine Trainings',
    emptyBody: 'Deine wöchentliche Regelmäßigkeit erscheint nach deinem ersten abgeschlossenen Training.',
    workoutsChart: 'Trainings pro Woche in den letzten 8 Wochen',
    setsLabel: 'Arbeitssätze pro Woche',
    setsChart: 'Arbeitssätze pro Woche in den letzten 8 Wochen',
  },
  balance: {
    title: 'Trainingsbalance',
    subtitle: 'Direkte Sätze pro Muskelgruppe diese Woche',
    empty: 'Diese Woche noch keine Sätze erfasst.',
    item: '{{muscle}} {{sets}}',
    open: 'Trainingsbalance öffnen',
  },
  strength: {
    title: 'Kraft',
    subtitle: 'Übungen, die du erfasst hast',
    empty: 'Der Kraftverlauf erscheint, sobald du Trainings erfasst.',
    row: { one: '{{count}} Einheit · zuletzt {{date}}', other: '{{count}} Einheiten · zuletzt {{date}}' },
  },
  bodyWeight: {
    title: 'Körpergewicht',
    subtitle: 'Deine erfassten Einträge – keine Schätzungen.',
    emptyTitle: 'Noch keine Wiegungen',
    emptyBody: 'Wieg dich ein paar Mal pro Woche, um einen verlässlichen Trend zu sehen.',
    log: 'Gewicht eintragen',
    latest: 'Zuletzt · {{date}}',
    change: 'Veränderung · {{range}}',
    chartRange: 'Diagrammzeitraum',
    proRanges: '90-Tage- und Gesamtzeitraum',
    chart: 'Körpergewichtstrend',
    showAll: { one: '{{count}} Eintrag anzeigen', other: 'Alle {{count}} Einträge anzeigen' },
  },
  body: {
    title: 'Körper',
    measurements: 'Körpermaße',
    measurementsSubtitle: 'Taille, Brust, Hüfte, Arme, Oberschenkel, Waden',
    photos: 'Fortschrittsfotos',
    photosSubtitle: 'Privat, nur auf diesem Gerät gespeichert',
  },
};
