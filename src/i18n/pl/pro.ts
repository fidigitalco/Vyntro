import type { Translation } from '../en';

/** Pro features, subscription disclosure and the paywall screen. */
export const pro: Translation['pro'] = {
  features: {
    plans: { title: 'Nielimitowane programy', description: 'Wersja darmowa obejmuje {{limit}} aktywny program.' },
    history: { title: 'Pełna historia treningów', description: 'Zobacz każdy zapisany trening. Wersja darmowa pokazuje ostatnie {{days}} dni; starsze treningi pozostają zapisane.' },
    ai: { title: 'Więcej zapytań AI', description: 'Dużo więcej pytań do trenera AI i skanów jedzenia co miesiąc.' },
    photos: { title: 'Więcej zdjęć postępów', description: 'Prowadź długi fotograficzny zapis postępów.' },
    measurements: { title: 'Nielimitowane pomiary ciała', description: 'Zapisuj pomiary ciała tak często, jak chcesz.' },
    stats: { title: 'Zaawansowane statystyki i raport', description: 'Objętość mięśni, trendy siły, dłuższe zakresy wykresów i szczegółowy raport tygodniowy.' },
    templates: { title: 'Więcej szablonów planów', description: 'Push/Pull/Legs, split na 5 dni i plany tylko z hantlami.' },
    compare: { title: 'Porównanie pomiarów i zdjęć', description: 'Porównaj dowolne dwie daty obok siebie.' },
    csv: { title: 'Eksport CSV', description: 'Eksport treningów, wagi i żywienia do arkusza kalkulacyjnego.' },
  },
  disclosure:
    'Plany miesięczne i roczne odnawiają się automatycznie, chyba że anulujesz je co najmniej 24 godziny przed końcem bieżącego okresu. Opłata za odnowienie jest pobierana w ciągu 24 godzin przed końcem okresu. Zarządzaj subskrypcją lub anuluj ją w każdej chwili w ustawieniach konta App Store lub Google Play. Dożywotni dostęp to jednorazowy zakup. Gdy Pro się skończy, nic nie zostanie usunięte: wszystkie dane zostają na tym urządzeniu i znów obowiązują limity wersji darmowej.',
};
