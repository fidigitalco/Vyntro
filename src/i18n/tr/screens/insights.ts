import type { Translation } from '../../en';

export const insights: Translation['insights'] = {
  title: "Analizler",
  subtitle: "Kendi kayıtlarınıza dayanır.",
  weekTargetMet: {
    one: "Bu hafta {{count}} antrenman tamamladınız — haftalık hedefinize ulaştınız.",
    other: "Bu hafta {{count}} antrenman tamamladınız — haftalık hedefinize ulaştınız.",
  },
  weekBehind: "Bu hafta planlanan {{target}} antrenmandan {{done}} tanesi yapıldı.",
  manyTrainingDays: "Son 7 günün {{count}} gününde antrenman yaptınız. Planlı dinlenme günleri çoğu programın parçasıdır.",
  proteinBelow: {
    one: "Kaydedilen son {{count}} günde protein hedefin altında kaldı.",
    other: "Kaydedilen son {{count}} günde protein hedefin altında kaldı.",
  },
  proteinMet: {
    one: "Kaydedilen son {{count}} günde protein hedefinize ulaştınız.",
    other: "Kaydedilen son {{count}} günün her birinde protein hedefinize ulaştınız.",
  },
  lowVolume: "Bu hafta {{muscle}} için daha az doğrudan set kaydettiniz ({{sets}}).",
  strengthUp: "{{exercise}}: tahmini 1RM {{weeks}} haftada %{{pct}} arttı.",
  stalled: "{{exercise}}: 3 antrenmandır aynı en yüksek ağırlık. “Sonraki hedef” önerisi nasıl ilerleyeceğinizi gösterir.",
  weightChange: "Vücut ağırlığı {{days}} günde {{change}}.",
  weightStable: "Vücut ağırlığı {{days}} gündür sabit.",
  empty: "Birkaç antrenman ve öğün kaydedin — yeterli veri olunca analizler görünür.",
  openReport: "Haftalık raporu aç",
};
