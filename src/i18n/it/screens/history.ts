import type { Translation } from '../../en';

export const history: Translation['history'] = {
  title: 'Storico allenamenti',
  sessions: { one: '{{count}}{{more}} sessione', other: '{{count}}{{more}} sessioni' },
  minutes: '{{count}} min',
  emptyTitle: 'Ancora nessun allenamento',
  emptyBody: 'Gli allenamenti completati appaiono qui.',
  olderTitle: {
    one: '{{count}} allenamento meno recente',
    other: '{{count}} allenamenti meno recenti',
  },
  olderBody: 'La versione gratuita mostra gli ultimi {{days}} giorni. Gli allenamenti più vecchi restano salvati e riappaiono con Pro.',
};
