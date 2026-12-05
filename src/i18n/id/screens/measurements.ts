import type { Translation } from '../../en';

export const measurements: Translation['measurements'] = {
  title: 'Ukuran tubuh',
  subtitle: 'Ukuran pita meteran yang Anda ambil sendiri',
  logToday: 'Catat hari ini',
  fillHint: 'Isi yang Anda ukur. Ukur di titik dan jam yang sama agar hasilnya bisa dibandingkan.',
  save: 'Simpan ukuran',
  history: 'Riwayat',
  historyCount: { one: '{{count}} hari pengukuran', other: '{{count}} hari pengukuran' },
  empty: 'Belum ada ukuran.',
  deleteDay: 'Hapus {{date}}',
  deleteConfirm: 'Hapus ukuran dari {{date}}?',
  siteValue: '{{site}} {{value}}',
  compareTitle: 'Bandingkan & tren',
  gateTitle: 'Perbandingan ukuran',
  gateDescription: 'Bandingkan dua tanggal berdampingan dan lihat tren tiap bagian.',
  needTwo: 'Catat minimal dua hari untuk membandingkan.',
  from: 'Dari',
  to: 'Ke',
  trend: 'Tren {{site}}',
  freeCount: {
    one: '{{count}} dari {{limit}} hari pengukuran di versi gratis',
    other: '{{count}} dari {{limit}} hari pengukuran di versi gratis',
  },
  limitTitle: 'Batas pengukuran tercapai',
  limitBody: 'Versi gratis mencakup {{limit}} hari pengukuran. Ukuran yang tersimpan tetap ada. Upgrade ke Pro untuk ukuran tanpa batas, atau hapus hari lama.',
};
