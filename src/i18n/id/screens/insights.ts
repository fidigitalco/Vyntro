import type { Translation } from '../../en';

export const insights: Translation['insights'] = {
  title: 'Wawasan',
  subtitle: 'Berdasarkan data yang Anda catat sendiri.',
  weekTargetMet: {
    one: 'Anda sudah menyelesaikan {{count}} latihan minggu ini — target mingguan tercapai.',
    other: 'Anda sudah menyelesaikan {{count}} latihan minggu ini — target mingguan tercapai.',
  },
  weekBehind: '{{done}} dari {{target}} latihan terjadwal selesai minggu ini.',
  manyTrainingDays: 'Anda berlatih {{count}} dari 7 hari terakhir. Hari istirahat terjadwal adalah bagian dari kebanyakan program.',
  proteinBelow: {
    one: 'Protein di bawah target pada {{count}} hari tercatat terakhir.',
    other: 'Protein di bawah target pada {{count}} hari tercatat terakhir.',
  },
  proteinMet: {
    one: 'Target protein tercapai pada {{count}} hari tercatat terakhir.',
    other: 'Target protein tercapai di setiap {{count}} hari tercatat terakhir.',
  },
  lowVolume: 'Set langsung untuk {{muscle}} minggu ini lebih sedikit ({{sets}}).',
  strengthUp: '{{exercise}}: perkiraan 1RM naik {{pct}}% dalam {{weeks}} minggu.',
  stalled: '{{exercise}}: beban puncak sama selama 3 sesi. Saran target berikutnya menunjukkan cara terus progres.',
  weightChange: 'Berat badan {{change}} dalam {{days}} hari.',
  weightStable: 'Berat badan stabil selama {{days}} hari.',
  empty: 'Catat beberapa latihan dan makanan — wawasan muncul setelah datanya cukup.',
  openReport: 'Buka laporan mingguan',
};
