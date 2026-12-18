import type { Translation } from '../../en';

export const tour: Translation['tour'] = {
  next: 'Lanjut',
  finish: 'Ayo mulai',
  skip: 'Lewati tur',
  progress: 'Langkah {{step}} dari {{total}}',
  replay: 'Tur aplikasi',
  replaySubtitle: 'Tampilkan tur panduan lagi',
  steps: {
    welcome: {
      title: 'Selamat datang di FitFour',
      body: 'Tur singkat lima bagian. Hanya sekitar 30 detik.',
    },
    insights: {
      title: 'Hari ini: hari Anda sekilas',
      body: 'Sesi hari ini, target progres berikutnya, protein, air, dan wawasan yang dihitung dari data Anda sendiri.',
    },
    train: {
      title: 'Latihan: program dan sesi',
      body: 'Pilih program awal atau buat sendiri, lalu mulai sesi. Pustaka latihan dan riwayat latihan juga ada di sini.',
    },
    workout: {
      title: 'Mencatat latihan',
      body: 'Masukkan berat dan repetisi, lalu centang tiap set. Timer istirahat mulai otomatis, dan kartu target berikutnya menyarankan progres hati-hati berdasarkan sesi terakhir.',
    },
    progress: {
      title: 'Progres: lihat apa yang berubah',
      body: 'Keseimbangan latihan per kelompok otot, tren kekuatan, berat badan, ukuran tubuh, foto progres, dan laporan mingguan.',
    },
    nutrition: {
      title: 'Nutrisi: protein dulu',
      body: 'Catat makanan, lihat sisa protein hari ini, dan pantau asupan air.',
    },
    profile: {
      title: 'Profil: pengaturan Anda',
      body: 'Ubah bahasa, satuan, dan target, atur pengingat, hubungkan Apple Health, cadangkan data, dan kelola Pro. Anda bisa memutar ulang tur ini di sini.',
    },
    done: {
      title: 'Semua siap',
      body: 'Mulai dengan memilih program di Latihan. Data Anda tetap pribadi di perangkat ini.',
    },
  },
};
