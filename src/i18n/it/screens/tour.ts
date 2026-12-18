import type { Translation } from '../../en';

export const tour: Translation['tour'] = {
  next: 'Avanti',
  finish: 'Andiamo',
  skip: 'Salta tour',
  progress: 'Passo {{step}} di {{total}}',
  replay: 'Tour dell’app',
  replaySubtitle: 'Rivedi il tour guidato',
  steps: {
    welcome: {
      title: 'Benvenuto in FitFour',
      body: 'Un rapido tour delle cinque sezioni. Ci vogliono circa 30 secondi.',
    },
    insights: {
      title: 'Oggi: la tua giornata in breve',
      body: 'La sessione di oggi, il prossimo obiettivo di progressione, proteine, acqua e approfondimenti calcolati dai tuoi dati.',
    },
    train: {
      title: 'Allenati: piani e allenamenti',
      body: 'Scegli un piano di partenza o crea il tuo, poi inizia una sessione. Qui trovi anche la libreria esercizi e lo storico allenamenti.',
    },
    workout: {
      title: 'Registrare un allenamento',
      body: 'Inserisci peso e ripetizioni e spunta ogni serie. Il timer di recupero parte da solo e la scheda del prossimo obiettivo suggerisce una progressione prudente basata sull’ultima sessione.',
    },
    progress: {
      title: 'Progressi: vedi cosa cambia',
      body: 'Equilibrio per gruppo muscolare, andamento della forza, peso corporeo, misure, foto dei progressi e report settimanale.',
    },
    nutrition: {
      title: 'Alimentazione: prima le proteine',
      body: 'Registra i pasti, vedi quante proteine mancano oggi e tieni traccia dell’acqua.',
    },
    profile: {
      title: 'Profilo: le tue impostazioni',
      body: 'Cambia lingua, unità e obiettivi, imposta promemoria, collega Apple Salute, fai il backup dei dati e gestisci Pro. Qui puoi anche rivedere questo tour.',
    },
    done: {
      title: 'È tutto pronto',
      body: 'Inizia scegliendo un piano in Allenati. I tuoi dati restano privati su questo dispositivo.',
    },
  },
};
