import type { Translation } from '../../en';

export const progress: Translation['progress'] = {
  title: 'Postępy',
  consistency: {
    title: 'Regularność',
    subtitle: 'Ukończone treningi na tydzień · cel {{target}}',
    emptyTitle: 'Brak treningów',
    emptyBody: 'Tygodniowa regularność pojawi się po pierwszym ukończonym treningu.',
    workoutsChart: 'Treningi na tydzień w ostatnich 8 tygodniach',
    setsLabel: 'Serie robocze na tydzień',
    setsChart: 'Serie robocze na tydzień w ostatnich 8 tygodniach',
  },
  balance: {
    title: 'Balans treningowy',
    subtitle: 'Serie bezpośrednie na grupę mięśni w tym tygodniu',
    empty: 'W tym tygodniu brak zapisanych serii.',
    item: '{{muscle}} {{sets}}',
    open: 'Otwórz balans treningowy',
  },
  strength: {
    title: 'Siła',
    subtitle: 'Zapisane ćwiczenia',
    empty: 'Historia siły pojawi się po zapisaniu treningów.',
    row: {
      one: '{{count}} trening · ostatnio {{date}}',
      few: '{{count}} treningi · ostatnio {{date}}',
      many: '{{count}} treningów · ostatnio {{date}}',
      other: '{{count}} treningu · ostatnio {{date}}',
    },
  },
  bodyWeight: {
    title: 'Masa ciała',
    subtitle: 'Twoje wpisy — bez szacunków.',
    emptyTitle: 'Brak ważeń',
    emptyBody: 'Waż się kilka razy w tygodniu, by zobaczyć wiarygodny trend.',
    log: 'Zapisz masę ciała',
    latest: 'Ostatnio · {{date}}',
    change: 'Zmiana · {{range}}',
    chartRange: 'Zakres wykresu',
    proRanges: 'Zakresy 90 dni i cały okres',
    chart: 'Trend masy ciała',
    showAll: {
      one: 'Pokaż {{count}} wpis',
      few: 'Pokaż wszystkie {{count}} wpisy',
      many: 'Pokaż wszystkie {{count}} wpisów',
      other: 'Pokaż wszystkie {{count}} wpisu',
    },
  },
  body: {
    title: 'Ciało',
    measurements: 'Pomiary',
    measurementsSubtitle: 'Talia, klatka, biodra, ramiona, uda, łydki',
    photos: 'Zdjęcia postępów',
    photosSubtitle: 'Prywatne, tylko na tym urządzeniu',
  },
};
