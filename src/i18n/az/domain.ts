import type { Translation } from '../en';

/** Text produced by domain logic: progression explanations, workout summaries, PRs, notifications. */
export const progression: Translation['progression'] = {
  noHistory:
    'Əvvəlki məşq qeydi yoxdur. {{repMin}}–{{repMax}} təkrarı yaxşı nəzarətlə yerinə yetirə biləcəyiniz çəki seçin.',
  topRangeHighEffort:
    'Təkrar aralığının yuxarı həddinə çatdınız, lakin maksimuma yaxın səy göstərdiyinizi qeyd etdiniz. Bu çəki daha rahat hiss olunana qədər onu təkrarlayın.',
  topRange: 'Keçən dəfə bütün setlərdə hədəf təkrar aralığının yuxarı həddinə çatdınız.',
  topRangeAssisted:
    'Keçən dəfə bütün setlərdə hədəf təkrar aralığının yuxarı həddinə çatdınız. Köməyi bir qədər azaltmağa çalışın.',
  twoSessionsBelow:
    'Bu çəki ilə ardıcıl iki məşqdə setlərin çoxu hədəf aralığından aşağı olub. Çəkini bir az azaltmaq yenidən aralığa qayıtmağa kömək edə bilər.',
  belowRange: 'Setlərin çoxu hədəf təkrar aralığından aşağı olub. Bu çəkini təkrarlayın və aralıqda qalmağa çalışın.',
  fewerReps:
    'Bu çəki ilə əvvəlki məşqdəkindən daha az ümumi təkrar etdiniz. Çəki artırmaq əvəzinə bu çəkini təkrarlayın.',
  fewerSets:
    'Bu çəki ilə planlaşdırılmış {{target}} setdən {{done}} setini tamamladınız. Bu çəkini təkrarlayın və bütün setləri tamamlamağa çalışın.',
  addReps: 'Çəkini artırmazdan əvvəl eyni çəki ilə setlərinizə bir təkrar əlavə etməyə çalışın.',
};

export const summary: Translation['summary'] = {
  setsAcross: '{{exercises}} üzrə {{sets}}',
  inMinutes: '({{minutes}} dəq)',
  volumeSame: 'Həcm keçən dəfə ilə təxminən eynidir.',
  volumeUp: 'Həcm keçən dəfə ilə müqayisədə {{pct}}% artıb.',
  volumeDown: 'Həcm keçən dəfə ilə müqayisədə {{pct}}% azalıb.',
  prs: { one: '{{count}} şəxsi rekord.', other: '{{count}} şəxsi rekord.' },
};

export const notifications: Translation['notifications'] = {
  channelReminders: 'Xatırlatmalar',
  channelRest: 'İstirahət taymeri',
  trainingDayTitle: 'Məşq günü',
  trainingDayBody: 'Bu gün üçün {{name}} planlaşdırılıb.',
  weighInTitle: 'Çəki ölçümü',
  weighInBody: 'Trendi izləmək istəyirsinizsə, bədən çəkinizi qeyd edin.',
  foodLogTitle: 'Qida gündəliyi',
  foodLogBody: 'Qidalanmanı izləyirsinizsə, bugünkü yeməkləri qeyd etməyi unutmayın.',
  restTitle: 'İstirahət bitdi',
  restBody: 'Növbəti setə hazırsınız.',
};

export const defaults: Translation['defaults'] = {
  workoutName: 'Məşq',
  planName: 'Mənim planım',
  dayName: 'Gün {{n}}',
  copySuffix: '{{name}} (surəti)',
};
