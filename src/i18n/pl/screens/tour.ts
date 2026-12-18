import type { Translation } from '../../en';

export const tour: Translation['tour'] = {
  next: 'Dalej',
  finish: 'Zaczynamy',
  skip: 'Pomiń',
  progress: 'Krok {{step}} z {{total}}',
  replay: 'Przewodnik',
  replaySubtitle: 'Pokaż przewodnik ponownie',
  steps: {
    welcome: {
      title: 'Witaj w FitFour',
      body: 'Krótki przegląd pięciu sekcji. Zajmie około 30 sekund.',
    },
    insights: {
      title: 'Dziś: Twój dzień w skrócie',
      body: 'Dzisiejszy trening, kolejny cel progresji, białko, woda i wnioski z Twoich danych.',
    },
    train: {
      title: 'Trening: plany i treningi',
      body: 'Wybierz gotowy plan lub zbuduj własny, a potem zacznij trening. Tu są też biblioteka ćwiczeń i historia treningów.',
    },
    workout: {
      title: 'Zapisywanie treningu',
      body: 'Wpisz ciężar i powtórzenia i zaznacz każdą serię. Timer przerwy startuje sam, a karta kolejnego celu podpowiada ostrożną progresję na podstawie ostatniego treningu.',
    },
    progress: {
      title: 'Postępy: zobacz, co się zmienia',
      body: 'Balans treningowy grup mięśni, trendy siły, masa ciała, pomiary, zdjęcia postępów i raport tygodniowy.',
    },
    nutrition: {
      title: 'Żywienie: najpierw białko',
      body: 'Zapisuj posiłki, sprawdzaj, ile białka zostało na dziś, i śledź wodę.',
    },
    profile: {
      title: 'Profil: Twoje ustawienia',
      body: 'Zmień język, jednostki i cele, ustaw przypomnienia, połącz Apple Zdrowie, zrób kopię danych i zarządzaj Pro. Tutaj możesz też powtórzyć ten przewodnik.',
    },
    done: {
      title: 'Wszystko gotowe',
      body: 'Zacznij od wyboru planu w zakładce Trening. Twoje dane zostają prywatnie na tym urządzeniu.',
    },
  },
};
