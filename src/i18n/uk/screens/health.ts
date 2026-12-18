import type { Translation } from '../../en';

/** Apple Health settings screen. */
export const health: Translation['health'] = {
  subtitle: 'Необовʼязково — вимкнено за замовчуванням',
  connect: 'Підключити {{platform}}',
  connectDescription: 'Обмін тренуваннями та вагою тіла між FitFour та Apple Health.',
  whatToSync: 'Що синхронізувати',
  saveWorkouts: {
    title: 'Зберігати тренування',
    description: 'Завершені тренування зберігаються як «Силове тренування» з часом початку й завершення.',
  },
  saveWeight: {
    title: 'Зберігати вагу тіла',
    description: 'Вага, яку ви записуєте у FitFour, також зберігається в Apple Health.',
  },
  readWeight: {
    title: 'Зчитувати вагу тіла',
    description: 'Зважування з розумних ваг або інших застосунків імпортуються (одне на день).',
  },
  importNow: 'Імпортувати вагу зараз',
  lastImport: 'Останній імпорт: {{date}}',
  notImported: 'Ще не імпортовано.',
  checkedOnOpen: 'Нові зважування також перевіряються під час відкриття застосунку.',
  privacySection: 'Конфіденційність',
  privacyText:
    'Дані про здоровʼя передаються лише між FitFour та Apple Health на цьому пристрої. Вони ніколи не завантажуються на сервер, не продаються й не використовуються для реклами. Вимкнення зупиняє синхронізацію; дані, що вже є в Apple Health, залишаються там, і ними можна керувати в застосунку «Здоровʼя».',
  openHealthSettings: 'Відкрити налаштування «Здоровʼя»',
  alerts: {
    connectedTitle: 'Apple Health підключено',
    importedDays: {
      one: 'Імпортовано {{count}} день зважування. ',
      few: 'Імпортовано {{count}} дні зважування. ',
      many: 'Імпортовано {{count}} днів зважування. ',
      other: 'Імпортовано {{count}} дня зважування. ',
    },
    manageAccess: 'Змінити, що FitFour може зчитувати й записувати, можна будь-коли в застосунку «Здоровʼя» → Профіль → Програми → FitFour.',
    couldNotConnect: 'Не вдалося підключити',
    importFinished: 'Імпорт завершено',
    importedNewDays: {
      one: 'Імпортовано {{count}} новий день зважування.',
      few: 'Імпортовано {{count}} нові дні зважування.',
      many: 'Імпортовано {{count}} нових днів зважування.',
      other: 'Імпортовано {{count}} нового дня зважування.',
    },
    noNewWeighIns: 'Нових зважувань не знайдено. Дні, які ви вже записали у FitFour, залишаються без змін.',
    importFailed: 'Помилка імпорту',
  },
};
