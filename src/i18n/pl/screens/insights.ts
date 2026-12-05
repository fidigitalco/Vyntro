import type { Translation } from '../../en';

export const insights: Translation['insights'] = {
  title: 'Wnioski',
  subtitle: 'Na podstawie Twoich zapisanych danych.',
  weekTargetMet: {
    one: 'W tym tygodniu ukończyłeś {{count}} trening — tygodniowy cel osiągnięty.',
    few: 'W tym tygodniu ukończyłeś {{count}} treningi — tygodniowy cel osiągnięty.',
    many: 'W tym tygodniu ukończyłeś {{count}} treningów — tygodniowy cel osiągnięty.',
    other: 'W tym tygodniu ukończyłeś {{count}} treningu — tygodniowy cel osiągnięty.',
  },
  weekBehind: 'W tym tygodniu wykonano {{done}} z {{target}} zaplanowanych treningów.',
  manyTrainingDays: 'Trenowałeś w {{count}} z ostatnich 7 dni. Zaplanowane dni odpoczynku to część większości programów.',
  proteinBelow: {
    one: 'Białko było poniżej celu w ostatnim {{count}} zapisanym dniu.',
    few: 'Białko było poniżej celu w ostatnich {{count}} zapisanych dniach.',
    many: 'Białko było poniżej celu w ostatnich {{count}} zapisanych dniach.',
    other: 'Białko było poniżej celu w ostatnich {{count}} zapisanych dniach.',
  },
  proteinMet: {
    one: 'Osiągnąłeś cel białka w ostatnim {{count}} zapisanym dniu.',
    few: 'Osiągnąłeś cel białka w każdym z ostatnich {{count}} zapisanych dni.',
    many: 'Osiągnąłeś cel białka w każdym z ostatnich {{count}} zapisanych dni.',
    other: 'Osiągnąłeś cel białka w każdym z ostatnich {{count}} zapisanych dni.',
  },
  lowVolume: 'W tym tygodniu zapisałeś mniej serii bezpośrednich na {{muscle}} ({{sets}}).',
  strengthUp: '{{exercise}}: szacowany 1RM wyższy o {{pct}}% w ciągu {{weeks}} tyg.',
  stalled: '{{exercise}}: ten sam maksymalny ciężar przez 3 treningi. Sugestia kolejnego celu pokaże, jak dalej robić postępy.',
  weightChange: 'Masa ciała {{change}} w ciągu {{days}} dni.',
  weightStable: 'Masa ciała stabilna od {{days}} dni.',
  empty: 'Zapisz kilka treningów i posiłków — wnioski pojawią się, gdy będzie dość danych.',
  openReport: 'Otwórz raport tygodniowy',
};
