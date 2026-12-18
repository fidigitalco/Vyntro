import type { Translation } from '../../en';

export const tour: Translation['tour'] = {
  next: 'Weiter',
  finish: 'Los geht’s',
  skip: 'Tour überspringen',
  progress: 'Schritt {{step}} von {{total}}',
  replay: 'App-Tour',
  replaySubtitle: 'Die geführte Tour erneut zeigen',
  steps: {
    welcome: {
      title: 'Willkommen bei FitFour',
      body: 'Eine kurze Tour durch die fünf Bereiche. Dauert etwa 30 Sekunden.',
    },
    insights: {
      title: 'Heute: dein Tag auf einen Blick',
      body: 'Die heutige Einheit, dein nächstes Steigerungsziel, Protein, Wasser und Erkenntnisse aus deinen eigenen Daten.',
    },
    train: {
      title: 'Training: Pläne und Einheiten',
      body: 'Wähle einen Startplan oder bau deinen eigenen und starte eine Einheit. Übungsbibliothek und Trainingsverlauf findest du auch hier.',
    },
    workout: {
      title: 'Ein Training erfassen',
      body: 'Gib Gewicht und Wiederholungen ein und hake jeden Satz ab. Der Pausentimer startet automatisch, und die Zielkarte schlägt eine vorsichtige Steigerung auf Basis deiner letzten Einheit vor.',
    },
    progress: {
      title: 'Fortschritt: sieh, was sich ändert',
      body: 'Trainingsbalance pro Muskelgruppe, Krafttrends, Körpergewicht, Körpermaße, Fortschrittsfotos und dein Wochenbericht.',
    },
    nutrition: {
      title: 'Ernährung: Protein zuerst',
      body: 'Trag Mahlzeiten ein, sieh, wie viel Protein heute noch fehlt, und behalte dein Wasser im Blick.',
    },
    profile: {
      title: 'Profil: deine Einstellungen',
      body: 'Sprache, Einheiten und Ziele ändern, Erinnerungen stellen, Apple Health verbinden, Daten sichern und Pro verwalten. Hier kannst du diese Tour wiederholen.',
    },
    done: {
      title: 'Alles bereit',
      body: 'Wähle zuerst unter Training einen Plan. Deine Daten bleiben privat auf diesem Gerät.',
    },
  },
};
