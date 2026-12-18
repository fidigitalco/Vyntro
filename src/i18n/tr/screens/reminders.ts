import type { Translation } from '../../en';

/** Reminders settings screen. */
export const reminders: Translation['reminders'] = {
  time: "Saat",
  title: 'Hatırlatıcılar',
  subtitle: 'Hepsi isteğe bağlı. Yalnızca yerel bildirimler.',
  hour: 'Saat',
  minute: 'Dakika',
  workouts: {
    section: 'Antrenmanlar',
    title: 'Antrenman günü hatırlatıcısı',
    description: 'Mevcut planınızda antrenman planlanan günlerde.',
  },
  weighIn: {
    section: 'Tartılma',
    title: 'Tartılma hatırlatıcısı',
    description: 'Her gün veya seçtiğiniz bir günde haftada bir kez.',
    daily: 'Her gün',
  },
  nutrition: {
    section: 'Beslenme',
    title: 'Beslenme günlüğü hatırlatıcısı',
    description: 'Takip ediyorsanız öğünlerinizi kaydetmeniz için günlük küçük bir hatırlatma.',
  },
  footer:
    'Hatırlatıcılar bilgilendirme amaçlıdır ve kolayca kapatılabilir. Bildirimlere izin verildiğinde, dinlenme zamanlayıcısı uygulama arka plandayken de sizi uyarabilir.',
  permission: {
    title: 'Bildirimler kapalı',
    message: 'Hatırlatıcıları kullanmak için Ayarlar’dan FitFour bildirimlerine izin verin.',
  },
};
