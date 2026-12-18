import type { Translation } from '../../en';

/** Data & backup settings screen. */
export const data: Translation['data'] = {
  title: 'Data & cadangan',
  intro:
    'Data Anda hanya tersimpan di perangkat ini. Ekspor cadangan secara rutin dan simpan di tempat aman (Files, iCloud Drive, Google Drive, email).',
  backup: {
    section: 'Cadangan',
    export: 'Ekspor cadangan',
    restore: 'Pulihkan dari cadangan',
    note: 'Cadangan mencakup profil, program, latihan, ukuran tubuh, dan catatan makanan. Foto progres tidak termasuk dan tetap di perangkat ini.',
  },
  icloud: {
    section: 'Cadangan iCloud',
    frequency: 'Cadangan otomatis',
    off: 'Mati',
    daily: 'Harian',
    weekly: 'Mingguan',
    monthly: 'Bulanan',
    lastBackup: 'Cadangan terakhir: {{date}}',
    never: 'Belum ada cadangan iCloud',
    backupNow: 'Cadangkan ke iCloud sekarang',
    done: 'Tersimpan di iCloud Drive.',
    unavailable: 'Masuk ke iCloud dan nyalakan iCloud Drive di Pengaturan iOS untuk memakai fitur ini.',
    note: 'Cadangan disimpan di Files → iCloud Drive → FitFour, dan {{count}} cadangan terbaru disimpan. Cadangan berjalan saat Anda membuka aplikasi. Untuk memulihkan, ketuk “Pulihkan dari cadangan” dan pilih file dari folder itu.',
  },
  gdrive: {
    section: 'Cadangan Google Drive',
    intro: 'Simpan cadangan ke Google Drive Anda sendiri. FitFour hanya bisa melihat file yang dibuatnya di sana.',
    connect: 'Hubungkan Google Drive',
    connected: 'Google Drive terhubung',
    connectedAs: 'Terhubung: {{email}}',
    backupNow: 'Cadangkan ke Google Drive sekarang',
    restore: 'Pulihkan dari Google Drive',
    done: 'Tersimpan di Google Drive.',
    noBackup: 'Belum ada cadangan FitFour di Google Drive Anda.',
    disconnect: 'Putuskan',
    disconnectConfirm: {
      title: 'Putuskan Google Drive?',
      message: 'Cadangan otomatis ke Google Drive berhenti. Cadangan yang sudah ada di Drive tetap di sana.',
    },
    note: 'Cadangan disimpan di folder “FitFour” di Google Drive Anda, dan {{count}} cadangan terbaru disimpan. Cadangan berjalan saat Anda membuka aplikasi.',
  },
  csv: {
    section: 'Ekspor spreadsheet',
    workouts: 'Latihan',
    workoutsSubtitle: 'Semua set yang selesai',
    bodyWeight: 'Berat badan',
    foodDiary: 'Catatan makanan',
  },
  danger: {
    section: 'Zona berbahaya',
    deleteAll: 'Hapus semua data',
  },
  restoreConfirm: {
    title: 'Pulihkan cadangan ini?',
    message:
      'Dari {{date}}: {{workouts}} latihan, {{plans}} program, {{weighIns}} penimbangan, {{foodEntries}} catatan makanan.\n\nIni mengganti semua data saat ini di perangkat (foto progres tetap disimpan).',
    confirm: 'Ganti data saya',
  },
  restored: {
    title: 'Dipulihkan',
    message: 'Data Anda sudah dipulihkan.',
  },
  wipeConfirm: {
    title: 'Hapus semua data?',
    message:
      'Menghapus profil, latihan, program, ukuran tubuh, foto, dan catatan makanan dari perangkat ini. Tindakan ini tidak bisa dibatalkan. Sebaiknya ekspor cadangan dulu.',
    confirm: 'Hapus semuanya',
  },
};
