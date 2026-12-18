import type { Translation } from '../../en';

/** Apple Health settings screen. */
export const health: Translation['health'] = {
  subtitle: 'Opsional — mati secara default',
  connect: 'Hubungkan {{platform}}',
  connectDescription: 'Bagikan latihan dan berat badan antara FitFour dan Apple Health.',
  whatToSync: 'Yang disinkronkan',
  saveWorkouts: {
    title: 'Simpan latihan',
    description: 'Sesi yang selesai disimpan sebagai Latihan Kekuatan dengan waktu mulai dan selesai.',
  },
  saveWeight: {
    title: 'Simpan berat badan',
    description: 'Berat yang Anda catat di FitFour juga disimpan ke Apple Health.',
  },
  readWeight: {
    title: 'Baca berat badan',
    description: 'Penimbangan dari timbangan pintar atau aplikasi lain diimpor (satu per hari).',
  },
  importNow: 'Impor berat sekarang',
  lastImport: 'Impor terakhir: {{date}}',
  notImported: 'Belum diimpor.',
  checkedOnOpen: 'Penimbangan baru juga dicek saat aplikasi dibuka.',
  privacySection: 'Privasi',
  privacyText:
    'Data kesehatan hanya berpindah antara FitFour dan Apple Health di perangkat ini. Data tidak pernah diunggah, dijual, atau dipakai untuk iklan. Mematikan fitur ini menghentikan sinkronisasi; data yang sudah ada di Apple Health tetap di sana dan bisa dikelola di app Kesehatan.',
  openHealthSettings: 'Buka pengaturan app Kesehatan',
  alerts: {
    connectedTitle: 'Apple Health terhubung',
    importedDays: {
      one: '{{count}} hari penimbangan diimpor. ',
      other: '{{count}} hari penimbangan diimpor. ',
    },
    manageAccess: 'Anda bisa mengubah apa yang boleh dibaca dan ditulis FitFour kapan saja di app Kesehatan → Profil → App → FitFour.',
    couldNotConnect: 'Gagal menghubungkan',
    importFinished: 'Impor selesai',
    importedNewDays: {
      one: '{{count}} hari penimbangan baru diimpor.',
      other: '{{count}} hari penimbangan baru diimpor.',
    },
    noNewWeighIns: 'Tidak ada penimbangan baru. Hari yang sudah dicatat di FitFour tetap seperti semula.',
    importFailed: 'Impor gagal',
  },
};
