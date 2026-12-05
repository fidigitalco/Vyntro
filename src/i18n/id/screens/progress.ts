import type { Translation } from '../../en';

export const progress: Translation['progress'] = {
  title: 'Progres',
  consistency: {
    title: 'Konsistensi',
    subtitle: 'Latihan selesai per minggu · target {{target}}',
    emptyTitle: 'Belum ada latihan',
    emptyBody: 'Konsistensi mingguan muncul setelah latihan pertama Anda selesai.',
    workoutsChart: 'Latihan per minggu selama 8 minggu terakhir',
    setsLabel: 'Set kerja per minggu',
    setsChart: 'Set kerja per minggu selama 8 minggu terakhir',
  },
  balance: {
    title: 'Keseimbangan latihan',
    subtitle: 'Set langsung per kelompok otot minggu ini',
    empty: 'Belum ada set tercatat minggu ini.',
    item: '{{muscle}} {{sets}}',
    open: 'Buka keseimbangan latihan',
  },
  strength: {
    title: 'Kekuatan',
    subtitle: 'Latihan yang sudah Anda catat',
    empty: 'Riwayat kekuatan muncul setelah Anda mencatat latihan.',
    row: { one: '{{count}} sesi · terakhir {{date}}', other: '{{count}} sesi · terakhir {{date}}' },
  },
  bodyWeight: {
    title: 'Berat badan',
    subtitle: 'Catatan Anda — bukan perkiraan.',
    emptyTitle: 'Belum ada penimbangan',
    emptyBody: 'Catat berat badan beberapa kali seminggu untuk melihat tren yang akurat.',
    log: 'Catat berat badan',
    latest: 'Terbaru · {{date}}',
    change: 'Perubahan · {{range}}',
    chartRange: 'Rentang grafik',
    proRanges: 'Rentang 90 hari dan semua',
    chart: 'Tren berat badan',
    showAll: { one: 'Tampilkan semua {{count}} catatan', other: 'Tampilkan semua {{count}} catatan' },
  },
  body: {
    title: 'Tubuh',
    measurements: 'Ukuran tubuh',
    measurementsSubtitle: 'Pinggang, dada, pinggul, lengan, paha, betis',
    photos: 'Foto progres',
    photosSubtitle: 'Pribadi, hanya tersimpan di perangkat ini',
  },
};
