import type { Translation } from '../en';

/** Pro features, subscription disclosure and the paywall screen. */
export const pro: Translation['pro'] = {
  features: {
    plans: { title: 'Unbegrenzt Trainingsprogramme', description: 'Kostenlos enthält {{limit}} aktives Programm.' },
    history: { title: 'Gesamter Trainingsverlauf', description: 'Sieh jedes erfasste Training. Kostenlos zeigt die letzten {{days}} Tage; ältere Trainings bleiben gespeichert.' },
    ai: { title: 'Mehr KI-Anfragen', description: 'Viel mehr Fragen an den KI-Coach und Essens-Scans pro Monat.' },
    photos: { title: 'Mehr Fortschrittsfotos', description: 'Halte deinen Fortschritt lange in Fotos fest.' },
    measurements: { title: 'Unbegrenzt Körpermaße', description: 'Erfasse Körpermaße, so oft du willst.' },
    stats: { title: 'Erweiterte Statistiken und Bericht', description: 'Muskelvolumen, Krafttrends, längere Diagrammzeiträume und der ausführliche Wochenbericht.' },
    templates: { title: 'Mehr Planvorlagen', description: 'Push/Pull/Legs, 5-Tage-Split und reine Kurzhantelpläne.' },
    compare: { title: 'Maß- & Fotovergleich', description: 'Vergleiche zwei beliebige Daten nebeneinander.' },
    csv: { title: 'CSV-Export', description: 'Tabellenfreundliche Exporte von Trainings, Gewicht und Ernährung.' },
  },
  disclosure:
    'Monats- und Jahrespläne verlängern sich automatisch, sofern sie nicht mindestens 24 Stunden vor Ende des aktuellen Zeitraums gekündigt werden. Die Verlängerung wird innerhalb von 24 Stunden vor Ende des Zeitraums abgebucht. Verwalten oder kündigen kannst du jederzeit in den Einstellungen deines App-Store- oder Google-Play-Kontos. Lifetime ist ein Einmalkauf. Wenn Pro endet, wird nichts gelöscht: Alle deine Daten bleiben auf diesem Gerät und die kostenlosen Limits gelten wieder.',
};
