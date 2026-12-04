import type { Translation } from '../../en';

/** Data & backup settings screen. */
export const data: Translation['data'] = {
  title: 'Məlumatlar və ehtiyat nüsxə',
  intro:
    'Məlumatlarınız yalnız bu cihazda saxlanılır. Müntəzəm olaraq ehtiyat nüsxə ixrac edin və onu etibarlı yerdə saxlayın (Files, iCloud Drive, Google Drive, e-poçt).',
  backup: {
    section: 'Ehtiyat nüsxə',
    export: 'Ehtiyat nüsxəni ixrac et (.json)',
    restore: 'Ehtiyat nüsxədən bərpa et',
    note: 'Ehtiyat nüsxəyə profiliniz, planlarınız, məşqləriniz, ölçüləriniz və qida gündəliyiniz daxildir. İrəliləyiş fotoları daxil deyil və bu cihazda qalır.',
  },
  icloud: {
    section: 'iCloud ehtiyat nüsxəsi',
    frequency: 'Avtomatik ehtiyat nüsxə',
    off: 'Söndür',
    daily: 'Gündəlik',
    weekly: 'Həftəlik',
    monthly: 'Aylıq',
    lastBackup: 'Son ehtiyat nüsxə: {{date}}',
    never: 'Hələ iCloud ehtiyat nüsxəsi yoxdur',
    backupNow: 'İndi iCloud-a yaz',
    done: 'iCloud Drive-a yazıldı.',
    unavailable: 'Bundan istifadə üçün iOS Ayarlarında iCloud-a daxil olun və iCloud Drive-ı açın.',
    note: 'Ehtiyat nüsxələr Fayllar → iCloud Drive → Vyntro qovluğuna yazılır, son {{count}} nüsxə saxlanılır. Nüsxə tətbiqi açanda çıxarılır. Bərpa üçün “Ehtiyat nüsxədən bərpa et” düyməsinə toxunun və həmin qovluqdan fayl seçin.',
  },
  gdrive: {
    section: 'Google Drive ehtiyat nüsxəsi',
    intro: 'Ehtiyat nüsxələri öz Google Drive-ınıza yazın. Vyntro orada yalnız özünün yaratdığı faylları görür.',
    connect: 'Google Drive-ı qoş',
    connected: 'Google Drive qoşulub',
    connectedAs: 'Qoşulub: {{email}}',
    backupNow: 'İndi Google Drive-a yaz',
    restore: 'Google Drive-dan bərpa et',
    done: 'Google Drive-a yazıldı.',
    noBackup: 'Google Drive-da hələ Vyntro ehtiyat nüsxəsi yoxdur.',
    disconnect: 'Ayır',
    disconnectConfirm: {
      title: 'Google Drive ayrılsın?',
      message: 'Google Drive-a avtomatik nüsxə dayanacaq. Drive-dakı nüsxələr yerində qalır.',
    },
    note: 'Ehtiyat nüsxələr Google Drive-dakı “Vyntro” qovluğuna yazılır, son {{count}} nüsxə saxlanılır. Nüsxə tətbiqi açanda çıxarılır.',
  },
  csv: {
    section: 'Cədvəl ixracı',
    workouts: 'Məşqlər (.csv)',
    workoutsSubtitle: 'Bütün tamamlanmış setlər',
    bodyWeight: 'Bədən çəkisi (.csv)',
    foodDiary: 'Qida gündəliyi (.csv)',
  },
  danger: {
    section: 'Təhlükəli zona',
    deleteAll: 'Bütün məlumatları sil',
  },
  restoreConfirm: {
    title: 'Bu ehtiyat nüsxə bərpa edilsin?',
    message:
      '{{date}} tarixli nüsxə: {{workouts}} məşq, {{plans}} plan, {{weighIns}} çəki qeydi, {{foodEntries}} qida qeydi.\n\nBu, cihazdakı bütün cari məlumatları əvəz edəcək (irəliləyiş fotoları saxlanılır).',
    confirm: 'Məlumatlarımı əvəz et',
  },
  restored: {
    title: 'Bərpa edildi',
    message: 'Məlumatlarınız bərpa edildi.',
  },
  wipeConfirm: {
    title: 'Bütün məlumatlar silinsin?',
    message:
      'Profiliniz, məşqləriniz, planlarınız, ölçüləriniz, fotolarınız və qida gündəliyiniz bu cihazdan silinəcək. Bu əməliyyatı geri qaytarmaq mümkün deyil. Əvvəlcə ehtiyat nüsxə ixrac etməyi tövsiyə edirik.',
    confirm: 'Hamısını sil',
  },
};
