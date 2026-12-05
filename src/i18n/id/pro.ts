import type { Translation } from '../en';

/** Pro features, subscription disclosure and the paywall screen. */
export const pro: Translation['pro'] = {
  features: {
    plans: { title: 'Program latihan tanpa batas', description: 'Versi gratis mencakup {{limit}} program aktif.' },
    history: { title: 'Riwayat latihan lengkap', description: 'Lihat semua latihan yang pernah dicatat. Versi gratis menampilkan {{days}} hari terakhir; latihan lama tetap tersimpan.' },
    ai: { title: 'Lebih banyak permintaan AI', description: 'Jauh lebih banyak pertanyaan ke pelatih AI dan pindaian makanan setiap bulan.' },
    photos: { title: 'Lebih banyak foto progres', description: 'Simpan catatan foto progres yang panjang.' },
    measurements: { title: 'Ukuran tubuh tanpa batas', description: 'Catat ukuran tubuh sesering yang Anda mau.' },
    stats: { title: 'Statistik dan laporan lanjutan', description: 'Volume otot, tren kekuatan, rentang grafik lebih panjang, dan laporan mingguan detail.' },
    templates: { title: 'Lebih banyak templat program', description: 'Push/Pull/Legs, split 5 hari, dan program khusus dumbel.' },
    compare: { title: 'Perbandingan ukuran & foto', description: 'Bandingkan dua tanggal secara berdampingan.' },
    csv: { title: 'Ekspor CSV', description: 'Ekspor latihan, berat badan, dan nutrisi yang mudah dibuka di spreadsheet.' },
  },
  disclosure:
    'Paket bulanan dan tahunan diperpanjang otomatis kecuali dibatalkan minimal 24 jam sebelum periode berjalan berakhir. Akun Anda ditagih untuk perpanjangan dalam 24 jam sebelum periode berakhir. Kelola atau batalkan kapan saja di pengaturan akun App Store atau Google Play. Seumur hidup adalah pembelian sekali bayar. Jika Pro berakhir, tidak ada yang dihapus: semua data tetap di perangkat ini dan batas versi gratis berlaku lagi.',
};
