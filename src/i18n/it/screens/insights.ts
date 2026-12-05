import type { Translation } from '../../en';

export const insights: Translation['insights'] = {
  title: 'Approfondimenti',
  subtitle: 'In base ai dati che hai registrato.',
  weekTargetMet: {
    one: 'Hai completato {{count}} allenamento questa settimana: obiettivo settimanale raggiunto.',
    other: 'Hai completato {{count}} allenamenti questa settimana: obiettivo settimanale raggiunto.',
  },
  weekBehind: '{{done}} allenamenti su {{target}} previsti fatti questa settimana.',
  manyTrainingDays: 'Ti sei allenato in {{count}} degli ultimi 7 giorni. I giorni di riposo previsti fanno parte della maggior parte dei programmi.',
  proteinBelow: {
    one: 'Le proteine sono state sotto l’obiettivo nell’ultimo {{count}} giorno registrato.',
    other: 'Le proteine sono state sotto l’obiettivo negli ultimi {{count}} giorni registrati.',
  },
  proteinMet: {
    one: 'Hai raggiunto l’obiettivo di proteine nell’ultimo {{count}} giorno registrato.',
    other: 'Hai raggiunto l’obiettivo di proteine in ciascuno degli ultimi {{count}} giorni registrati.',
  },
  lowVolume: 'Questa settimana hai registrato meno serie dirette per {{muscle}} ({{sets}}).',
  strengthUp: '{{exercise}}: 1RM stimato +{{pct}}% in {{weeks}} settimane.',
  stalled: '{{exercise}}: stesso carico massimo per 3 sessioni. Il suggerimento del prossimo obiettivo ti mostra come continuare a progredire.',
  weightChange: 'Peso corporeo {{change}} in {{days}} giorni.',
  weightStable: 'Peso corporeo stabile in {{days}} giorni.',
  empty: 'Registra qualche allenamento e pasto: gli approfondimenti appaiono quando ci sono abbastanza dati.',
  openReport: 'Apri report settimanale',
};
