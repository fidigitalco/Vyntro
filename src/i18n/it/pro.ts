import type { Translation } from '../en';

/** Pro features, subscription disclosure and the paywall screen. */
export const pro: Translation['pro'] = {
  features: {
    plans: { title: 'Programmi illimitati', description: 'La versione gratuita include {{limit}} programma attivo.' },
    history: { title: 'Storico completo', description: 'Vedi ogni allenamento registrato. La versione gratuita mostra gli ultimi {{days}} giorni; quelli più vecchi restano salvati.' },
    ai: { title: 'Più richieste AI', description: 'Molte più domande al coach AI e scansioni del cibo ogni mese.' },
    photos: { title: 'Più foto dei progressi', description: 'Tieni un lungo archivio fotografico dei tuoi progressi.' },
    measurements: { title: 'Misure corporee illimitate', description: 'Registra le misure corporee tutte le volte che vuoi.' },
    stats: { title: 'Statistiche avanzate e report', description: 'Volume muscolare, andamento della forza, intervalli più lunghi nei grafici e report settimanale dettagliato.' },
    templates: { title: 'Più modelli di piano', description: 'Push/Pull/Legs, split su 5 giorni e piani solo manubri.' },
    compare: { title: 'Confronto misure e foto', description: 'Confronta due date qualsiasi fianco a fianco.' },
    csv: { title: 'Esportazione CSV', description: 'Esportazioni per fogli di calcolo di allenamenti, peso e alimentazione.' },
  },
  disclosure:
    'I piani mensili e annuali si rinnovano automaticamente se non vengono annullati almeno 24 ore prima della fine del periodo in corso. Il rinnovo viene addebitato sul tuo account entro le 24 ore precedenti la fine del periodo. Puoi gestire o annullare in qualsiasi momento dalle impostazioni del tuo account App Store o Google Play. A vita è un acquisto una tantum. Se Pro termina, non viene eliminato nulla: tutti i tuoi dati restano su questo dispositivo e tornano a valere i limiti gratuiti.',
};
