import type { Translation } from '../../en';

/** Data & backup settings screen. */
export const data: Translation['data'] = {
  title: 'Veriler ve yedekleme',
  intro:
    'Verileriniz yalnızca bu cihazda bulunur. Düzenli olarak yedek dışa aktarın ve güvenli bir yerde saklayın (Dosyalar, iCloud Drive, Google Drive, e-posta).',
  backup: {
    section: 'Yedekleme',
    export: 'Yedeği dışa aktar (.json)',
    restore: 'Yedekten geri yükle',
    note: 'Yedekler profilinizi, planlarınızı, antrenmanlarınızı, ölçülerinizi ve beslenme günlüğünüzü içerir. İlerleme fotoğrafları dahil değildir ve bu cihazda kalır.',
  },
  icloud: {
    section: 'iCloud yedeği',
    frequency: 'Otomatik yedek',
    off: 'Kapalı',
    daily: 'Günlük',
    weekly: 'Haftalık',
    monthly: 'Aylık',
    lastBackup: 'Son yedek: {{date}}',
    never: 'Henüz iCloud yedeği yok',
    backupNow: 'Şimdi iCloud’a yedekle',
    done: 'iCloud Drive’a kaydedildi.',
    unavailable: 'Bunu kullanmak için iOS Ayarlar’da iCloud’a giriş yapın ve iCloud Drive’ı açın.',
    note: 'Yedekler Dosyalar → iCloud Drive → Vyntro klasörüne kaydedilir ve en yeni {{count}} yedek saklanır. Yedek, uygulamayı açtığınızda alınır. Geri yüklemek için “Yedekten geri yükle”ye dokunun ve bu klasörden bir dosya seçin.',
  },
  gdrive: {
    section: 'Google Drive yedeği',
    intro: 'Yedekleri kendi Google Drive’ınıza kaydedin. Vyntro orada yalnızca kendi oluşturduğu dosyaları görür.',
    connect: 'Google Drive’ı bağla',
    connected: 'Google Drive bağlı',
    connectedAs: 'Bağlı: {{email}}',
    backupNow: 'Şimdi Google Drive’a yedekle',
    restore: 'Google Drive’dan geri yükle',
    done: 'Google Drive’a kaydedildi.',
    noBackup: 'Google Drive’ınızda henüz Vyntro yedeği yok.',
    disconnect: 'Bağlantıyı kes',
    disconnectConfirm: {
      title: 'Google Drive bağlantısı kesilsin mi?',
      message: 'Google Drive’a otomatik yedekleme durur. Drive’daki yedekler orada kalır.',
    },
    note: 'Yedekler Google Drive’ınızdaki “Vyntro” klasörüne kaydedilir ve en yeni {{count}} yedek saklanır. Yedek, uygulamayı açtığınızda alınır.',
  },
  csv: {
    section: 'Tablo olarak dışa aktarma',
    workouts: 'Antrenmanlar (.csv)',
    workoutsSubtitle: 'Tamamlanan her set',
    bodyWeight: 'Vücut ağırlığı (.csv)',
    foodDiary: 'Beslenme günlüğü (.csv)',
  },
  danger: {
    section: 'Tehlikeli bölge',
    deleteAll: 'Tüm verileri sil',
  },
  restoreConfirm: {
    title: 'Bu yedek geri yüklensin mi?',
    message:
      '{{date}} tarihli: {{workouts}} antrenman, {{plans}} plan, {{weighIns}} tartım, {{foodEntries}} besin kaydı.\n\nBu işlem bu cihazdaki tüm mevcut verilerin yerine geçer (ilerleme fotoğrafları korunur).',
    confirm: 'Verilerimi değiştir',
  },
  restored: {
    title: 'Geri yüklendi',
    message: 'Verileriniz geri yüklendi.',
  },
  wipeConfirm: {
    title: 'Tüm veriler silinsin mi?',
    message:
      'Profiliniz, antrenmanlarınız, planlarınız, ölçüleriniz, fotoğraflarınız ve beslenme günlüğünüz bu cihazdan silinir. Bu işlem geri alınamaz. Önce bir yedek dışa aktarmayı düşünün.',
    confirm: 'Her şeyi sil',
  },
};
