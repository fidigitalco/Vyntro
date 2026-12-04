import type { Translation } from '../../en';

export const measurements: Translation['measurements'] = {
  title: 'Ölçülər',
  subtitle: 'Santimetr lentlə özünüzün götürdüyü ölçülər',
  logToday: 'Bu günü qeyd et',
  fillHint:
    'Ölçdüyünüz istənilən göstəricini doldurun. Müqayisə edilə bilən nəticələr üçün eyni nöqtədə və günün eyni vaxtında ölçün.',
  save: 'Ölçüləri yadda saxla',
  history: 'Tarixçə',
  historyCount: { one: '{{count}} ölçü günü', other: '{{count}} ölçü günü' },
  empty: 'Hələ ölçü yoxdur.',
  deleteDay: '{{date}} tarixini sil',
  deleteConfirm: '{{date}} tarixli ölçülər silinsin?',
  siteValue: '{{site}} {{value}}',
  compareTitle: 'Müqayisə və trendlər',
  gateTitle: 'Ölçü müqayisəsi',
  gateDescription: 'İstənilən iki tarixi yan-yana müqayisə edin və hər nöqtə üzrə trendə baxın.',
  needTwo: 'Müqayisə üçün ən azı iki gün qeyd edin.',
  from: 'Başlanğıc tarixi',
  to: 'Son tarix',
  trend: '{{site}} trendi',
  freeCount: {
    one: 'Pulsuz versiyada {{count}}/{{limit}} ölçü günü',
    other: 'Pulsuz versiyada {{count}}/{{limit}} ölçü günü',
  },
  limitTitle: 'Ölçü limiti doldu',
  limitBody: 'Pulsuz versiyaya {{limit}} ölçü günü daxildir. Saxlanmış ölçüləriniz qalır. Limitsiz ölçü üçün Pro-ya keçin və ya köhnə günü silin.',
};
