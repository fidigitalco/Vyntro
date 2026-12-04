import type { Translation } from '../../en';

export const progress: Translation['progress'] = {
  title: 'İlerleme',
  consistency: {
    title: 'Düzenlilik',
    subtitle: 'Haftalık tamamlanan antrenmanlar · hedef {{target}}',
    emptyTitle: 'Henüz antrenman yok',
    emptyBody: 'Haftalık düzenliliğiniz, ilk antrenmanınızı tamamladıktan sonra burada görünecek.',
    workoutsChart: 'Son 8 haftada haftalık antrenman sayısı',
    setsLabel: 'Haftalık çalışma setleri',
    setsChart: 'Son 8 haftada haftalık çalışma seti sayısı',
  },
  balance: {
    title: 'Antrenman dengesi',
    subtitle: 'Bu hafta kas grubu başına doğrudan setler',
    empty: 'Bu hafta henüz set kaydedilmedi.',
    item: '{{muscle}} {{sets}}',
    open: 'Antrenman dengesini aç',
  },
  strength: {
    title: 'Güç',
    subtitle: 'Kaydettiğiniz egzersizler',
    empty: 'Antrenman kaydettiğinizde güç geçmişi burada görünür.',
    row: { one: '{{count}} antrenman · son: {{date}}', other: '{{count}} antrenman · son: {{date}}' },
  },
  bodyWeight: {
    title: 'Vücut ağırlığı',
    subtitle: 'Kaydettiğiniz değerler — tahmin yok.',
    emptyTitle: 'Henüz tartım yok',
    emptyBody: 'Güvenilir bir eğilim görmek için kilonuzu haftada birkaç kez kaydedin.',
    log: 'Vücut ağırlığını kaydet',
    latest: 'En son · {{date}}',
    change: 'Değişim · {{range}}',
    chartRange: 'Grafik aralığı',
    proRanges: '90 günlük ve tüm zamanlar aralıkları',
    chart: 'Vücut ağırlığı eğilimi',
    showAll: { one: '{{count}} kaydın tümünü göster', other: '{{count}} kaydın tümünü göster' },
  },
  body: {
    title: 'Vücut',
    measurements: 'Ölçüler',
    measurementsSubtitle: 'Bel, göğüs, basen, kollar, uyluklar, baldırlar',
    photos: 'İlerleme fotoğrafları',
    photosSubtitle: 'Özel, yalnızca bu cihazda saklanır',
  },
};
