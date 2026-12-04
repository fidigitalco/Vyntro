import type { Translation } from '../../en';

export const insights: Translation['insights'] = {
  title: "Analiz",
  subtitle: "Öz qeydlərinizə əsaslanır.",
  weekTargetMet: {
    one: "Bu həftə {{count}} məşq tamamladınız — həftəlik hədəfə çatdınız.",
    other: "Bu həftə {{count}} məşq tamamladınız — həftəlik hədəfə çatdınız.",
  },
  weekBehind: "Bu həftə planlaşdırılan {{target}} məşqdən {{done}}-i edilib.",
  manyTrainingDays: "Son 7 gündən {{count}}-də məşq etmisiniz. Planlı istirahət günləri əksər proqramların bir hissəsidir.",
  proteinBelow: {
    one: "Son {{count}} qeyd olunmuş gündə zülal hədəfdən aşağı olub.",
    other: "Son {{count}} qeyd olunmuş gündə zülal hədəfdən aşağı olub.",
  },
  proteinMet: {
    one: "Son {{count}} qeyd olunmuş gündə zülal hədəfinə çatdınız.",
    other: "Son {{count}} qeyd olunmuş günün hər birində zülal hədəfinə çatdınız.",
  },
  lowVolume: "Bu həftə «{{muscle}}» üçün daha az birbaşa set qeyd etmisiniz ({{sets}}).",
  strengthUp: "{{exercise}}: təxmini 1RM {{weeks}} həftədə {{pct}}% artıb.",
  stalled: "{{exercise}}: 3 məşqdir eyni maksimum çəki. «Növbəti hədəf» təklifi irəliləməyin yolunu göstərir.",
  weightChange: "Bədən çəkisi {{days}} gündə {{change}}.",
  weightStable: "Bədən çəkisi {{days}} gündə sabit qalıb.",
  empty: "Bir neçə məşq və yemək qeyd edin — kifayət qədər məlumat olanda analiz görünəcək.",
  openReport: "Həftəlik hesabatı aç",
};
