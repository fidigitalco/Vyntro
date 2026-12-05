import type { Translation } from '../../en';

export const history: Translation['history'] = {
  title: 'Riwayat latihan',
  sessions: { one: '{{count}}{{more}} sesi', other: '{{count}}{{more}} sesi' },
  minutes: '{{count}} mnt',
  emptyTitle: 'Belum ada latihan',
  emptyBody: 'Latihan yang selesai muncul di sini.',
  olderTitle: {
    one: '{{count}} latihan lama',
    other: '{{count}} latihan lama',
  },
  olderBody: 'Versi gratis menampilkan {{days}} hari terakhir. Latihan lama tetap tersimpan dan muncul lagi dengan Pro.',
};
