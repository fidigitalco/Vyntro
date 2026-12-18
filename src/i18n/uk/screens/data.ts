import type { Translation } from '../../en';

/** Data & backup settings screen. */
export const data: Translation['data'] = {
  title: 'Дані та резервні копії',
  intro:
    'Ваші дані зберігаються лише на цьому пристрої. Регулярно експортуйте резервну копію та зберігайте її в надійному місці (Файли, iCloud Drive, Google Drive, пошта).',
  backup: {
    section: 'Резервна копія',
    export: 'Експортувати копію',
    restore: 'Відновити з копії',
    note: 'Копія містить профіль, плани, тренування, заміри та щоденник харчування. Фото прогресу не входять і залишаються на цьому пристрої.',
  },
  icloud: {
    section: 'Копія в iCloud',
    frequency: 'Автоматична копія',
    off: 'Вимк.',
    daily: 'Щодня',
    weekly: 'Щотижня',
    monthly: 'Щомісяця',
    lastBackup: 'Остання копія: {{date}}',
    never: 'Копії в iCloud ще немає',
    backupNow: 'Зберегти в iCloud зараз',
    done: 'Збережено в iCloud Drive.',
    unavailable: 'Щоб користуватися цим, увійдіть в iCloud і ввімкніть iCloud Drive у налаштуваннях iOS.',
    note: 'Копії зберігаються у Файли → iCloud Drive → FitFour, залишаються {{count}} найновіших. Вони створюються, коли ви відкриваєте застосунок. Щоб відновити, натисніть «Відновити з копії» й виберіть файл із цієї папки.',
  },
  gdrive: {
    section: 'Копія в Google Drive',
    intro: 'Зберігайте копії на власному Google Drive. FitFour бачить лише файли, які створює там сам.',
    connect: 'Підключити Google Drive',
    connected: 'Google Drive підключено',
    connectedAs: 'Підключено: {{email}}',
    backupNow: 'Зберегти в Google Drive зараз',
    restore: 'Відновити з Google Drive',
    done: 'Збережено в Google Drive.',
    noBackup: 'На вашому Google Drive ще немає копії FitFour.',
    disconnect: 'Відключити',
    disconnectConfirm: {
      title: 'Відключити Google Drive?',
      message: 'Автоматичні копії в Google Drive припиняться. Копії, що вже є на Drive, залишаться.',
    },
    note: 'Копії зберігаються в папці «FitFour» на вашому Google Drive, залишаються {{count}} найновіших. Вони створюються, коли ви відкриваєте застосунок.',
  },
  csv: {
    section: 'Експорт у таблицю',
    workouts: 'Тренування',
    workoutsSubtitle: 'Кожен виконаний підхід',
    bodyWeight: 'Вага тіла',
    foodDiary: 'Щоденник харчування',
  },
  danger: {
    section: 'Небезпечна зона',
    deleteAll: 'Видалити всі дані',
  },
  restoreConfirm: {
    title: 'Відновити цю копію?',
    message:
      'Від {{date}}: тренувань — {{workouts}}, планів — {{plans}}, зважувань — {{weighIns}}, записів їжі — {{foodEntries}}.\n\nУсі поточні дані на цьому пристрої буде замінено (фото прогресу збережуться).',
    confirm: 'Замінити мої дані',
  },
  restored: {
    title: 'Відновлено',
    message: 'Ваші дані відновлено.',
  },
  wipeConfirm: {
    title: 'Видалити всі дані?',
    message:
      'Буде видалено профіль, тренування, плани, заміри, фото та щоденник харчування з цього пристрою. Це незворотно. Спершу варто експортувати копію.',
    confirm: 'Видалити все',
  },
};
