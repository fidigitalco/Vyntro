import type { Translation } from '../../en';

/** Apple Health settings screen. */
export const health: Translation['health'] = {
  subtitle: 'İsteğe bağlı — varsayılan olarak kapalı',
  connect: '{{platform}} bağlantısı kur',
  connectDescription: 'Antrenmanları ve vücut ağırlığını FitFour ile Apple Sağlık arasında paylaşın.',
  whatToSync: 'Neler eşitlensin',
  saveWorkouts: {
    title: 'Antrenmanları kaydet',
    description: 'Tamamlanan antrenmanlar, başlangıç ve bitiş saatleriyle birlikte Kuvvet Antrenmanı olarak kaydedilir.',
  },
  saveWeight: {
    title: 'Vücut ağırlığını kaydet',
    description: 'FitFour’da kaydettiğiniz kilolar Apple Sağlık’a da kaydedilir.',
  },
  readWeight: {
    title: 'Vücut ağırlığını oku',
    description: 'Akıllı tartılardan veya diğer uygulamalardan gelen tartımlar içe aktarılır (günde bir tane).',
  },
  importNow: 'Kiloyu şimdi içe aktar',
  lastImport: 'Son içe aktarma: {{date}}',
  notImported: 'Henüz içe aktarılmadı.',
  checkedOnOpen: 'Yeni tartımlar uygulama açıldığında da kontrol edilir.',
  privacySection: 'Gizlilik',
  privacyText:
    'Sağlık verileri yalnızca bu cihazda FitFour ile Apple Sağlık arasında aktarılır. Hiçbir zaman sunucuya yüklenmez, satılmaz veya reklam için kullanılmaz. Bunu kapatmak eşitlemeyi durdurur; Apple Sağlık’ta zaten bulunan veriler orada kalır ve Sağlık uygulamasından yönetilebilir.',
  openHealthSettings: 'Sağlık uygulaması ayarlarını aç',
  alerts: {
    connectedTitle: 'Apple Sağlık bağlandı',
    importedDays: {
      one: '{{count}} günlük tartım içe aktarıldı. ',
      other: '{{count}} günlük tartım içe aktarıldı. ',
    },
    manageAccess: 'FitFour’nun neleri okuyup yazabileceğini istediğiniz zaman Sağlık uygulaması → Profil → Uygulamalar → FitFour bölümünden değiştirebilirsiniz.',
    couldNotConnect: 'Bağlanılamadı',
    importFinished: 'İçe aktarma tamamlandı',
    importedNewDays: {
      one: '{{count}} günlük yeni tartım içe aktarıldı.',
      other: '{{count}} günlük yeni tartım içe aktarıldı.',
    },
    noNewWeighIns: 'Yeni tartım bulunamadı. FitFour’da zaten kaydettiğiniz günler olduğu gibi korunur.',
    importFailed: 'İçe aktarma başarısız oldu',
  },
};
