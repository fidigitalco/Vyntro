import type { Translation } from '../en';

/** Text produced by domain logic: progression explanations, workout summaries, PRs, notifications. */
export const progression: Translation['progression'] = {
  noHistory: 'Brak zapisanych treningów. Wybierz ciężar, który podniesiesz {{repMin}}–{{repMax}} razy z dobrą kontrolą.',
  topRangeHighEffort:
    'Doszedłeś do górnej granicy zakresu powtórzeń, ale wysiłek był prawie maksymalny. Powtarzaj ten ciężar, aż będzie łatwiejszy.',
  topRange: 'Ostatnio we wszystkich seriach doszedłeś do górnej granicy zakresu powtórzeń.',
  topRangeAssisted: 'Ostatnio we wszystkich seriach doszedłeś do górnej granicy zakresu powtórzeń. Spróbuj z nieco mniejszą asystą.',
  twoSessionsBelow: 'Dwa treningi z rzędu głównie poniżej zakresu przy tym ciężarze. Lekka redukcja pomoże wrócić do zakresu.',
  belowRange: 'Większość serii poniżej docelowego zakresu powtórzeń. Powtórz ten ciężar i postaraj się zmieścić w zakresie.',
  fewerReps: 'Przy tym ciężarze zrobiłeś mniej powtórzeń niż ostatnio. Powtórz go zamiast dokładać.',
  fewerSets: 'Przy tym ciężarze zrobiłeś {{done}} z {{target}} zaplanowanych serii. Powtórz go i postaraj się zrobić wszystkie.',
  addReps: 'Zostań przy tym ciężarze i spróbuj dodać powtórzenie w seriach, zanim go zwiększysz.',
};

export const summary: Translation['summary'] = {
  setsAcross: '{{sets}} w {{exercises}}',
  inMinutes: 'w {{minutes}} min',
  volumeSame: 'Objętość podobna jak ostatnio.',
  volumeUp: 'Objętość wyższa o {{pct}}% niż ostatnio.',
  volumeDown: 'Objętość niższa o {{pct}}% niż ostatnio.',
  prs: {
    one: '{{count}} rekord osobisty.',
    few: '{{count}} rekordy osobiste.',
    many: '{{count}} rekordów osobistych.',
    other: '{{count}} rekordu osobistego.',
  },
};

export const notifications: Translation['notifications'] = {
  channelReminders: 'Przypomnienia',
  channelRest: 'Timer przerwy',
  trainingDayTitle: 'Dzień treningowy',
  trainingDayBody: 'Na dziś zaplanowano: {{name}}.',
  weighInTitle: 'Ważenie',
  weighInBody: 'Zapisz swoją wagę, jeśli chcesz śledzić trend.',
  foodLogTitle: 'Dziennik jedzenia',
  foodLogBody: 'Krótkie przypomnienie, by zapisać dzisiejsze posiłki, jeśli je śledzisz.',
  restTitle: 'Koniec przerwy',
  restBody: 'Gotowy na kolejną serię.',
};

export const defaults: Translation['defaults'] = {
  workoutName: 'Trening',
  planName: 'Mój plan',
  dayName: 'Dzień {{n}}',
  copySuffix: '{{name}} (kopia)',
};
