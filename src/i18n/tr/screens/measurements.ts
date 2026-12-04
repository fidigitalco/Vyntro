import type { Translation } from '../../en';

export const measurements: Translation['measurements'] = {
  title: 'Ölçüler',
  subtitle: 'Kendi aldığınız mezura ölçüleri',
  logToday: 'Bugünü kaydet',
  fillHint: 'Ölçtüklerinizi doldurun. Karşılaştırılabilir sonuçlar için günün aynı saatinde ve aynı noktadan ölçün.',
  save: 'Ölçüleri kaydet',
  history: 'Geçmiş',
  historyCount: { one: '{{count}} ölçüm günü', other: '{{count}} ölçüm günü' },
  empty: 'Henüz ölçü yok.',
  deleteDay: 'Sil: {{date}}',
  deleteConfirm: '{{date}} tarihli ölçüler silinsin mi?',
  siteValue: '{{site}} {{value}}',
  compareTitle: 'Karşılaştırma ve eğilimler',
  gateTitle: 'Ölçü karşılaştırması',
  gateDescription: 'Herhangi iki tarihi yan yana karşılaştırın ve her bölge için eğilimi görün.',
  needTwo: 'Karşılaştırmak için en az iki gün kaydedin.',
  from: 'Başlangıç',
  to: 'Bitiş',
  trend: '{{site}} eğilimi',
  freeCount: {
    one: 'Ücretsiz sürümde {{count}}/{{limit}} ölçüm günü',
    other: 'Ücretsiz sürümde {{count}}/{{limit}} ölçüm günü',
  },
  limitTitle: 'Ölçüm limitine ulaşıldı',
  limitBody: 'Ücretsiz sürümde {{limit}} ölçüm günü bulunur. Kayıtlı ölçüleriniz kalır. Sınırsız ölçüm için Pro’ya geçin ya da eski bir günü silin.',
};
