import type { Translation } from '../en';

/** Pro features, subscription disclosure and the paywall screen. */
export const pro: Translation['pro'] = {
  features: {
    plans: { title: 'Limitsiz məşq proqramları', description: 'Pulsuz versiyaya {{limit}} aktiv proqram daxildir.' },
    history: { title: 'Tam məşq tarixçəsi', description: 'Qeyd etdiyiniz bütün məşqləri görün. Pulsuz versiya son {{days}} günü göstərir, köhnə məşqlər saxlanılır.' },
    ai: { title: 'Daha çox AI sorğusu', description: 'Hər ay AI məşqçiyə daha çox sual verin və daha çox qida skan edin.' },
    photos: { title: 'Daha çox irəliləyiş şəkli', description: 'İrəliləyişinizin uzun foto tarixçəsini saxlayın.' },
    measurements: { title: 'Limitsiz bədən ölçüləri', description: 'Bədən ölçülərini istədiyiniz qədər tez-tez qeyd edin.' },
    stats: { title: 'Genişləndirilmiş statistika və hesabat', description: 'Əzələ həcmi, güc trendləri, uzun qrafik dövrləri və ətraflı həftəlik hesabat.' },
    templates: {
      title: 'Daha çox plan şablonu',
      description: 'İtələmə/Dartma/Ayaqlar, 5 günlük bölgü və yalnız hantelli planlar.',
    },
    compare: { title: 'Ölçü və foto müqayisəsi', description: 'İstənilən iki tarixi yan-yana müqayisə edin.' },
    csv: { title: 'CSV ixracı', description: 'Məşqlərin, çəkinin və qidalanmanın cədvəl proqramları üçün uyğun ixracı.' },
  },
  disclosure:
    'Aylıq və illik planlar cari dövrün bitməsinə ən azı 24 saat qalmış ləğv edilmədikdə avtomatik olaraq yenilənir. Yenilənmə haqqı dövrün bitməsindən əvvəlki 24 saat ərzində hesabınızdan tutulur. Abunəliyi istənilən vaxt App Store və ya Google Play hesabınızın ayarlarında idarə edə və ya ləğv edə bilərsiniz. Ömürlük seçim birdəfəlik alışdır. Pro bitərsə, heç nə silinmir: bütün məlumatlarınız bu cihazda qalır və yenidən pulsuz limitlər tətbiq olunur.',
};
