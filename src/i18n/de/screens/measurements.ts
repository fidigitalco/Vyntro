import type { Translation } from '../../en';

export const measurements: Translation['measurements'] = {
  title: 'Körpermaße',
  subtitle: 'Maße, die du selbst mit dem Maßband nimmst',
  logToday: 'Heute eintragen',
  fillHint: 'Trag ein, was du gemessen hast. Miss immer an derselben Stelle und zur selben Tageszeit, damit die Werte vergleichbar sind.',
  save: 'Maße speichern',
  history: 'Verlauf',
  historyCount: { one: '{{count}} Messtag', other: '{{count}} Messtage' },
  empty: 'Noch keine Maße.',
  deleteDay: '{{date}} löschen',
  deleteConfirm: 'Maße vom {{date}} löschen?',
  siteValue: '{{site}} {{value}}',
  compareTitle: 'Vergleich & Trends',
  gateTitle: 'Maßvergleich',
  gateDescription: 'Vergleiche zwei beliebige Daten nebeneinander und sieh den Trend jeder Stelle.',
  needTwo: 'Trag an mindestens zwei Tagen ein, um zu vergleichen.',
  from: 'Von',
  to: 'Bis',
  trend: '{{site}}: Trend',
  freeCount: {
    one: '{{count}} von {{limit}} Messtagen in der Gratisversion',
    other: '{{count}} von {{limit}} Messtagen in der Gratisversion',
  },
  limitTitle: 'Messlimit erreicht',
  limitBody: 'Die Gratisversion umfasst {{limit}} Messtage. Deine gespeicherten Maße bleiben. Hol dir Pro für unbegrenzte Maße oder lösche einen alten Tag.',
};
