import type { Translation } from '../../en';

export const measurements: Translation['measurements'] = {
  title: 'Misure',
  subtitle: 'Misure col metro prese da te',
  logToday: 'Registra oggi',
  fillHint: 'Compila quelle che hai misurato. Misura nello stesso punto e alla stessa ora per risultati confrontabili.',
  save: 'Salva misure',
  history: 'Storico',
  historyCount: { one: '{{count}} giorno di misure', other: '{{count}} giorni di misure' },
  empty: 'Ancora nessuna misura.',
  deleteDay: 'Elimina {{date}}',
  deleteConfirm: 'Eliminare le misure del {{date}}?',
  siteValue: '{{site}} {{value}}',
  compareTitle: 'Confronto e andamento',
  gateTitle: 'Confronto misure',
  gateDescription: 'Confronta due date qualsiasi fianco a fianco e vedi l’andamento di ogni punto.',
  needTwo: 'Registra almeno due giorni per confrontare.',
  from: 'Da',
  to: 'A',
  trend: 'Andamento {{site}}',
  freeCount: {
    one: '{{count}} di {{limit}} giorni di misure nella versione gratuita',
    other: '{{count}} di {{limit}} giorni di misure nella versione gratuita',
  },
  limitTitle: 'Limite misure raggiunto',
  limitBody: 'La versione gratuita include {{limit}} giorni di misure. Le misure salvate restano. Passa a Pro per misure illimitate oppure elimina un giorno vecchio.',
};
