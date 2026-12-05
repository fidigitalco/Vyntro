import type { Translation } from '../en';

/** Text produced by domain logic: progression explanations, workout summaries, PRs, notifications. */
export const progression: Translation['progression'] = {
  noHistory: 'Nessuna sessione precedente registrata. Scegli un carico che riesci a sollevare per {{repMin}}–{{repMax}} ripetizioni con un buon controllo.',
  topRangeHighEffort:
    'Hai raggiunto il limite alto del tuo range di ripetizioni, ma con uno sforzo quasi massimale. Ripeti questo carico finché non ti sembra più gestibile.',
  topRange: 'L’ultima volta hai raggiunto il limite alto del range di ripetizioni in tutte le serie.',
  topRangeAssisted: 'L’ultima volta hai raggiunto il limite alto del range di ripetizioni in tutte le serie. Prova con un po’ meno assistenza.',
  twoSessionsBelow: 'Due sessioni di fila per lo più sotto il range con questo carico. Una piccola riduzione può aiutarti a rientrare nel range.',
  belowRange: 'La maggior parte delle serie è rimasta sotto il range di ripetizioni. Ripeti questo carico e cerca di restare nel range.',
  fewerReps: 'Hai fatto meno ripetizioni totali della sessione precedente con questo carico. Ripetilo invece di aumentare il peso.',
  fewerSets: 'Hai completato {{done}} serie su {{target}} previste con questo carico. Ripetilo e cerca di completarle tutte.',
  addReps: 'Mantieni lo stesso carico e prova ad aggiungere una ripetizione alle serie prima di aumentare il peso.',
};

export const summary: Translation['summary'] = {
  setsAcross: '{{sets}} in {{exercises}}',
  inMinutes: 'in {{minutes}} min',
  volumeSame: 'Volume circa uguale all’ultima volta.',
  volumeUp: 'Volume +{{pct}}% rispetto all’ultima volta.',
  volumeDown: 'Volume −{{pct}}% rispetto all’ultima volta.',
  prs: { one: '{{count}} record personale.', other: '{{count}} record personali.' },
};

export const notifications: Translation['notifications'] = {
  channelReminders: 'Promemoria',
  channelRest: 'Timer di recupero',
  trainingDayTitle: 'Giorno di allenamento',
  trainingDayBody: 'Oggi è previsto {{name}}.',
  weighInTitle: 'Pesata',
  weighInBody: 'Registra il tuo peso se vuoi seguirne l’andamento.',
  foodLogTitle: 'Diario alimentare',
  foodLogBody: 'Un piccolo promemoria per registrare i pasti di oggi, se li stai tracciando.',
  restTitle: 'Recupero finito',
  restBody: 'Pronto per la prossima serie.',
};

export const defaults: Translation['defaults'] = {
  workoutName: 'Allenamento',
  planName: 'Il mio piano',
  dayName: 'Giorno {{n}}',
  copySuffix: '{{name}} (copia)',
};
