import type { Translation } from '../../en';

/** Apple Health settings screen. */
export const health: Translation['health'] = {
  subtitle: 'İstəyə görə — standart olaraq söndürülüb',
  connect: '{{platform}} ilə əlaqələndir',
  connectDescription: 'Məşqləri və bədən çəkisini FitFour ilə Apple Health arasında paylaşın.',
  whatToSync: 'Nə sinxronlaşdırılsın',
  saveWorkouts: {
    title: 'Məşqləri saxla',
    description: 'Tamamlanmış məşqlər başlama və bitmə vaxtı ilə “Güc məşqi” (Strength Training) kimi saxlanılır.',
  },
  saveWeight: {
    title: 'Bədən çəkisini saxla',
    description: 'FitFour-da qeyd etdiyiniz çəkilər Apple Health-ə də yazılır.',
  },
  readWeight: {
    title: 'Bədən çəkisini oxu',
    description: 'Ağıllı tərəzilərdən və ya digər tətbiqlərdən gələn çəki qeydləri idxal olunur (gündə bir dəfə).',
  },
  importNow: 'Çəkini indi idxal et',
  lastImport: 'Son idxal: {{date}}',
  notImported: 'Hələ idxal olunmayıb.',
  checkedOnOpen: 'Yeni çəki qeydləri tətbiq açılanda da yoxlanılır.',
  privacySection: 'Məxfilik',
  privacyText:
    'Sağlamlıq məlumatları yalnız bu cihazda FitFour ilə Apple Health arasında ötürülür. Onlar heç vaxt serverə yüklənmir, satılmır və reklam üçün istifadə olunmur. Bunu söndürmək sinxronizasiyanı dayandırır; Apple Health-də artıq olan məlumatlar orada qalır və Health tətbiqində idarə oluna bilər.',
  openHealthSettings: 'Health tətbiqinin ayarlarını aç',
  alerts: {
    connectedTitle: 'Apple Health qoşuldu',
    importedDays: {
      one: '{{count}} günün çəki qeydi idxal olundu. ',
      other: '{{count}} günün çəki qeydi idxal olundu. ',
    },
    manageAccess:
      'FitFour-nun nəyi oxuya və yaza biləcəyini istənilən vaxt Health tətbiqində dəyişə bilərsiniz: Profile → Apps → FitFour.',
    couldNotConnect: 'Qoşulmaq mümkün olmadı',
    importFinished: 'İdxal tamamlandı',
    importedNewDays: {
      one: '{{count}} günün yeni çəki qeydi idxal olundu.',
      other: '{{count}} günün yeni çəki qeydi idxal olundu.',
    },
    noNewWeighIns: 'Yeni çəki qeydi tapılmadı. FitFour-da artıq qeyd etdiyiniz günlər olduğu kimi saxlanılır.',
    importFailed: 'İdxal alınmadı',
  },
};
