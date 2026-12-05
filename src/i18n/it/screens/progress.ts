import type { Translation } from '../../en';

export const progress: Translation['progress'] = {
  title: 'Progressi',
  consistency: {
    title: 'Costanza',
    subtitle: 'Allenamenti completati a settimana · obiettivo {{target}}',
    emptyTitle: 'Ancora nessun allenamento',
    emptyBody: 'La tua costanza settimanale apparirà dopo il primo allenamento completato.',
    workoutsChart: 'Allenamenti a settimana nelle ultime 8 settimane',
    setsLabel: 'Serie allenanti a settimana',
    setsChart: 'Serie allenanti a settimana nelle ultime 8 settimane',
  },
  balance: {
    title: 'Equilibrio di allenamento',
    subtitle: 'Serie dirette per gruppo muscolare questa settimana',
    empty: 'Ancora nessuna serie registrata questa settimana.',
    item: '{{muscle}} {{sets}}',
    open: 'Apri equilibrio di allenamento',
  },
  strength: {
    title: 'Forza',
    subtitle: 'Esercizi che hai registrato',
    empty: 'Lo storico della forza appare quando registri gli allenamenti.',
    row: { one: '{{count}} sessione · ultima {{date}}', other: '{{count}} sessioni · ultima {{date}}' },
  },
  bodyWeight: {
    title: 'Peso corporeo',
    subtitle: 'Le tue registrazioni, nessuna stima.',
    emptyTitle: 'Ancora nessuna pesata',
    emptyBody: 'Registra il peso qualche volta a settimana per vedere un andamento affidabile.',
    log: 'Registra peso corporeo',
    latest: 'Ultimo · {{date}}',
    change: 'Variazione · {{range}}',
    chartRange: 'Intervallo grafico',
    proRanges: 'Intervalli 90 giorni e sempre',
    chart: 'Andamento del peso corporeo',
    showAll: { one: 'Mostra {{count}} voce', other: 'Mostra tutte le {{count}} voci' },
  },
  body: {
    title: 'Corpo',
    measurements: 'Misure',
    measurementsSubtitle: 'Vita, petto, fianchi, braccia, cosce, polpacci',
    photos: 'Foto progressi',
    photosSubtitle: 'Private, salvate solo su questo dispositivo',
  },
};
