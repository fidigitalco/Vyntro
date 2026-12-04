import type { Translation } from '../en';

/** Text produced by domain logic: progression explanations, workout summaries, PRs, notifications. */
export const progression: Translation['progression'] = {
  noHistory: 'Kayıtlı önceki antrenman yok. {{repMin}}–{{repMax}} tekrarı iyi kontrolle kaldırabileceğiniz bir ağırlık seçin.',
  topRangeHighEffort:
    'Tekrar aralığınızın üst sınırına ulaştınız, ancak neredeyse maksimum efor bildirdiniz. Bu ağırlık daha rahat hissettirene kadar aynı ağırlıkla devam edin.',
  topRange: 'Geçen sefer tüm setlerde hedef tekrar aralığınızın üst sınırına ulaştınız.',
  topRangeAssisted: 'Geçen sefer tüm setlerde hedef tekrar aralığınızın üst sınırına ulaştınız. Biraz daha az destek deneyin.',
  twoSessionsBelow: 'Bu ağırlıkta üst üste iki antrenmanda çoğunlukla hedef aralığınızın altında kaldınız. Küçük bir azaltma, yeniden aralığa girmenize yardımcı olabilir.',
  belowRange: 'Setlerin çoğu hedef tekrar aralığınızın altında kaldı. Aynı ağırlıkla devam edin ve aralık içinde kalmayı hedefleyin.',
  fewerReps: 'Bu ağırlıkta önceki antrenmana göre toplamda daha az tekrar yaptınız. Ağırlık eklemek yerine aynı ağırlığı tekrarlayın.',
  fewerSets: 'Bu ağırlıkta planlanan {{target}} setin {{done}} tanesini tamamladınız. Aynı ağırlıkla devam edin ve tüm setleri tamamlamayı hedefleyin.',
  addReps: 'Ağırlığı artırmadan önce aynı ağırlıkla setlerinize birer tekrar eklemeye çalışın.',
};

export const summary: Translation['summary'] = {
  setsAcross: '{{exercises}} için {{sets}}',
  inMinutes: '{{minutes}} dk içinde',
  volumeSame: 'Hacim geçen seferle hemen hemen aynı.',
  volumeUp: 'Hacim geçen sefere göre %{{pct}} arttı.',
  volumeDown: 'Hacim geçen sefere göre %{{pct}} azaldı.',
  prs: { one: '{{count}} kişisel rekor.', other: '{{count}} kişisel rekor.' },
};

export const notifications: Translation['notifications'] = {
  channelReminders: 'Hatırlatıcılar',
  channelRest: 'Dinlenme zamanlayıcısı',
  trainingDayTitle: 'Antrenman günü',
  trainingDayBody: '{{name}} bugün için planlandı.',
  weighInTitle: 'Tartılma',
  weighInBody: 'Eğilimi takip etmek isterseniz vücut ağırlığınızı kaydedin.',
  foodLogTitle: 'Beslenme günlüğü',
  foodLogBody: 'Takip ediyorsanız, bugünkü öğünlerinizi kaydetmeniz için kısa bir hatırlatma.',
  restTitle: 'Dinlenme bitti',
  restBody: 'Bir sonraki sete hazırsınız.',
};

export const defaults: Translation['defaults'] = {
  workoutName: 'Antrenman',
  planName: 'Planım',
  dayName: '{{n}}. Gün',
  copySuffix: '{{name}} (kopya)',
};
