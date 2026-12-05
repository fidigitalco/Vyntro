import type { Translation } from '../en';

/** Text produced by domain logic: progression explanations, workout summaries, PRs, notifications. */
export const progression: Translation['progression'] = {
  noHistory: 'Noch keine früheren Einheiten. Wähle ein Gewicht, das du {{repMin}}–{{repMax}} Mal sauber bewegen kannst.',
  topRangeHighEffort:
    'Du hast das obere Ende deines Wiederholungsbereichs erreicht, aber fast maximale Anstrengung angegeben. Bleib bei diesem Gewicht, bis es sich leichter anfühlt.',
  topRange: 'Letztes Mal hast du in allen Sätzen das obere Ende deines Zielbereichs erreicht.',
  topRangeAssisted: 'Letztes Mal hast du in allen Sätzen das obere Ende deines Zielbereichs erreicht. Versuch es mit etwas weniger Unterstützung.',
  twoSessionsBelow: 'Zwei Einheiten in Folge meist unter deinem Zielbereich mit diesem Gewicht. Eine kleine Reduktion hilft dir, wieder in den Bereich zu kommen.',
  belowRange: 'Die meisten Sätze lagen unter deinem Zielbereich. Bleib bei diesem Gewicht und versuch, im Bereich zu bleiben.',
  fewerReps: 'Du hast insgesamt weniger Wiederholungen geschafft als letztes Mal mit diesem Gewicht. Wiederhole es, statt zu steigern.',
  fewerSets: 'Du hast {{done}} von {{target}} geplanten Sätzen mit diesem Gewicht geschafft. Wiederhole es und versuch, alle Sätze zu schaffen.',
  addReps: 'Bleib beim gleichen Gewicht und versuch, pro Satz eine Wiederholung mehr zu schaffen, bevor du steigerst.',
};

export const summary: Translation['summary'] = {
  setsAcross: '{{sets}} in {{exercises}}',
  inMinutes: 'in {{minutes}} Min.',
  volumeSame: 'Volumen etwa wie beim letzten Mal.',
  volumeUp: 'Volumen {{pct}} % höher als letztes Mal.',
  volumeDown: 'Volumen {{pct}} % niedriger als letztes Mal.',
  prs: { one: '{{count}} persönlicher Rekord.', other: '{{count}} persönliche Rekorde.' },
};

export const notifications: Translation['notifications'] = {
  channelReminders: 'Erinnerungen',
  channelRest: 'Pausentimer',
  trainingDayTitle: 'Trainingstag',
  trainingDayBody: '{{name}} steht heute an.',
  weighInTitle: 'Wiegen',
  weighInBody: 'Trag dein Körpergewicht ein, wenn du den Trend verfolgen möchtest.',
  foodLogTitle: 'Ernährungstagebuch',
  foodLogBody: 'Kurze Erinnerung: Trag deine heutigen Mahlzeiten ein, wenn du trackst.',
  restTitle: 'Pause vorbei',
  restBody: 'Bereit für deinen nächsten Satz.',
};

export const defaults: Translation['defaults'] = {
  workoutName: 'Training',
  planName: 'Mein Plan',
  dayName: 'Tag {{n}}',
  copySuffix: '{{name}} (Kopie)',
};
