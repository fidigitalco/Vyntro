import type { Translation } from '../../en';

/** Reminders settings screen. */
export const reminders: Translation['reminders'] = {
  time: "Saat",
  title: 'Xatırlatmalar',
  subtitle: 'Hamısı istəyə görədir. Yalnız lokal bildirişlər.',
  hour: 'Saat',
  minute: 'Dəqiqə',
  workouts: {
    section: 'Məşqlər',
    title: 'Məşq günü xatırlatması',
    description: 'Cari planınızda məşq nəzərdə tutulan günlərdə.',
  },
  weighIn: {
    section: 'Çəki ölçümü',
    title: 'Çəki ölçümü xatırlatması',
    description: 'Hər gün və ya seçdiyiniz gündə həftədə bir dəfə.',
    daily: 'Hər gün',
  },
  nutrition: {
    section: 'Qidalanma',
    title: 'Qida gündəliyi xatırlatması',
    description: 'Qidalanmanı izləyirsinizsə, yeməkləri qeyd etmək üçün gündəlik xatırlatma.',
  },
  footer:
    'Xatırlatmalar məlumat xarakteri daşıyır və asanlıqla söndürülə bilər. Bildirişlərə icazə verildikdən sonra istirahət taymeri tətbiq arxa fonda olanda da sizə xəbərdarlıq edə bilər.',
  permission: {
    title: 'Bildirişlər söndürülüb',
    message: 'Xatırlatmalardan istifadə etmək üçün Ayarlarda FitFour-ya bildiriş icazəsi verin.',
  },
};
