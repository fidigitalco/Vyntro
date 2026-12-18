import type { Translation } from '../../en';

/** Reminders settings screen. */
export const reminders: Translation['reminders'] = {
  time: 'Waktu',
  title: 'Pengingat',
  subtitle: 'Semua opsional. Hanya notifikasi lokal.',
  hour: 'Jam',
  minute: 'Menit',
  workouts: {
    section: 'Latihan',
    title: 'Pengingat hari latihan',
    description: 'Pada hari ketika program Anda menjadwalkan sesi.',
  },
  weighIn: {
    section: 'Timbang badan',
    title: 'Pengingat timbang badan',
    description: 'Setiap hari, atau seminggu sekali di hari pilihan Anda.',
    daily: 'Harian',
  },
  nutrition: {
    section: 'Nutrisi',
    title: 'Pengingat catatan makanan',
    description: 'Dorongan harian untuk mencatat makanan, jika Anda mencatatnya.',
  },
  footer:
    'Pengingat bersifat informatif dan mudah dimatikan. Timer istirahat juga bisa memberi tahu saat aplikasi di latar belakang setelah notifikasi diizinkan.',
  permission: {
    title: 'Notifikasi mati',
    message: 'Izinkan notifikasi untuk FitFour di Pengaturan untuk memakai pengingat.',
  },
};
