import type { Translation } from '../en';

/** Text produced by domain logic: progression explanations, workout summaries, PRs, notifications. */
export const progression: Translation['progression'] = {
  noHistory: 'Попередніх тренувань ще немає. Оберіть вагу, з якою зможете контрольовано виконати {{repMin}}–{{repMax}} повторень.',
  topRangeHighEffort:
    'Ви дійшли до верхньої межі діапазону повторень, але зусилля було майже максимальним. Повторюйте цю вагу, доки вона не стане легшою.',
  topRange: 'Минулого разу ви дійшли до верхньої межі цільового діапазону повторень у всіх підходах.',
  topRangeAssisted: 'Минулого разу ви дійшли до верхньої межі цільового діапазону повторень у всіх підходах. Спробуйте трохи зменшити допомогу.',
  twoSessionsBelow: 'Два тренування поспіль із цією вагою більшість підходів була нижче цільового діапазону. Невелике зниження ваги допоможе повернутися в діапазон.',
  belowRange: 'Більшість підходів була нижче цільового діапазону повторень. Повторіть цю вагу й намагайтеся триматися в діапазоні.',
  fewerReps: 'Загалом повторень було менше, ніж минулого разу з цією вагою. Повторіть її, а не додавайте вагу.',
  fewerSets: 'Ви виконали {{done}} із {{target}} запланованих підходів із цією вагою. Повторіть її та спробуйте виконати всі підходи.',
  addReps: 'Залиште ту саму вагу й спробуйте додати по повторенню в підходах, перш ніж збільшувати вагу.',
};

export const summary: Translation['summary'] = {
  setsAcross: '{{sets}} у {{exercises}}',
  inMinutes: 'за {{minutes}} хв',
  volumeSame: 'Обʼєм приблизно як минулого разу.',
  volumeUp: 'Обʼєм більший на {{pct}}%, ніж минулого разу.',
  volumeDown: 'Обʼєм менший на {{pct}}%, ніж минулого разу.',
  prs: {
    one: '{{count}} особистий рекорд.',
    few: '{{count}} особисті рекорди.',
    many: '{{count}} особистих рекордів.',
    other: '{{count}} особистого рекорду.',
  },
};

export const notifications: Translation['notifications'] = {
  channelReminders: 'Нагадування',
  channelRest: 'Таймер відпочинку',
  trainingDayTitle: 'День тренування',
  trainingDayBody: 'На сьогодні заплановано «{{name}}».',
  weighInTitle: 'Зважування',
  weighInBody: 'Запишіть свою вагу, якщо хочете відстежувати динаміку.',
  foodLogTitle: 'Щоденник харчування',
  foodLogBody: 'Коротке нагадування записати сьогоднішні прийоми їжі, якщо ви їх відстежуєте.',
  restTitle: 'Відпочинок завершено',
  restBody: 'Готові до наступного підходу.',
};

export const defaults: Translation['defaults'] = {
  workoutName: 'Тренування',
  planName: 'Мій план',
  dayName: 'День {{n}}',
  copySuffix: '{{name}} (копія)',
};
