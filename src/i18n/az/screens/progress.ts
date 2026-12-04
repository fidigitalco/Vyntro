import type { Translation } from '../../en';

export const progress: Translation['progress'] = {
  title: 'İrəliləyiş',
  consistency: {
    title: 'Ardıcıllıq',
    subtitle: 'Həftəlik tamamlanmış məşqlər · hədəf {{target}}',
    emptyTitle: 'Hələ məşq yoxdur',
    emptyBody: 'Həftəlik ardıcıllığınız ilk tamamlanmış məşqdən sonra görünəcək.',
    workoutsChart: 'Son 8 həftədə həftəlik məşqlər',
    setsLabel: 'Həftəlik işçi setlər',
    setsChart: 'Son 8 həftədə həftəlik işçi setlər',
  },
  balance: {
    title: 'Məşq balansı',
    subtitle: 'Bu həftə əzələ qrupları üzrə birbaşa setlər',
    empty: 'Bu həftə hələ set qeyd olunmayıb.',
    item: '{{muscle}} {{sets}}',
    open: 'Məşq balansını aç',
  },
  strength: {
    title: 'Güc',
    subtitle: 'Qeyd etdiyiniz hərəkətlər',
    empty: 'Məşqləri qeyd etdikdən sonra güc tarixçəsi görünəcək.',
    row: { one: '{{count}} məşq · sonuncu {{date}}', other: '{{count}} məşq · sonuncu {{date}}' },
  },
  bodyWeight: {
    title: 'Bədən çəkisi',
    subtitle: 'Qeyd etdiyiniz dəyərlər — təxmin yoxdur.',
    emptyTitle: 'Hələ çəki qeydi yoxdur',
    emptyBody: 'Etibarlı trend görmək üçün çəkinizi həftədə bir neçə dəfə qeyd edin.',
    log: 'Bədən çəkisini qeyd et',
    latest: 'Sonuncu · {{date}}',
    change: 'Dəyişiklik · {{range}}',
    chartRange: 'Qrafik dövrü',
    proRanges: '90 günlük və bütün dövr',
    chart: 'Bədən çəkisi trendi',
    showAll: { one: 'Bütün {{count}} qeydi göstər', other: 'Bütün {{count}} qeydi göstər' },
  },
  body: {
    title: 'Bədən',
    measurements: 'Ölçülər',
    measurementsSubtitle: 'Bel, sinə, omba, qollar, budlar, baldırlar',
    photos: 'İrəliləyiş fotoları',
    photosSubtitle: 'Şəxsi, yalnız bu cihazda saxlanılır',
  },
};
