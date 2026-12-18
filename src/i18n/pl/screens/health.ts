import type { Translation } from '../../en';

/** Apple Health settings screen. */
export const health: Translation['health'] = {
  subtitle: 'Opcjonalne — domyślnie wyłączone',
  connect: 'Połącz {{platform}}',
  connectDescription: 'Udostępniaj treningi i masę ciała między FitFour a Apple Zdrowie.',
  whatToSync: 'Co synchronizować',
  saveWorkouts: {
    title: 'Zapisuj treningi',
    description: 'Ukończone treningi są zapisywane jako trening siłowy z godziną rozpoczęcia i zakończenia.',
  },
  saveWeight: {
    title: 'Zapisuj masę ciała',
    description: 'Wagi zapisane w FitFour trafiają też do Apple Zdrowie.',
  },
  readWeight: {
    title: 'Odczytuj masę ciała',
    description: 'Ważenia z inteligentnych wag lub innych aplikacji są importowane (jedno na dzień).',
  },
  importNow: 'Importuj wagę teraz',
  lastImport: 'Ostatni import: {{date}}',
  notImported: 'Jeszcze nie zaimportowano.',
  checkedOnOpen: 'Nowe ważenia są też sprawdzane po otwarciu aplikacji.',
  privacySection: 'Prywatność',
  privacyText:
    'Dane zdrowotne są przesyłane tylko między FitFour a Apple Zdrowie na tym urządzeniu. Nigdy nie są wysyłane, sprzedawane ani używane do reklam. Wyłączenie tej opcji zatrzymuje synchronizację; dane już zapisane w Apple Zdrowie zostają tam i można nimi zarządzać w aplikacji Zdrowie.',
  openHealthSettings: 'Otwórz ustawienia Zdrowia',
  alerts: {
    connectedTitle: 'Apple Zdrowie połączone',
    importedDays: {
      one: 'Zaimportowano {{count}} dzień ważenia. ',
      few: 'Zaimportowano {{count}} dni ważenia. ',
      many: 'Zaimportowano {{count}} dni ważenia. ',
      other: 'Zaimportowano {{count}} dnia ważenia. ',
    },
    manageAccess: 'W każdej chwili możesz zmienić, co FitFour może odczytywać i zapisywać: aplikacja Zdrowie → Profil → Aplikacje → FitFour.',
    couldNotConnect: 'Nie udało się połączyć',
    importFinished: 'Import zakończony',
    importedNewDays: {
      one: 'Zaimportowano {{count}} nowy dzień ważenia.',
      few: 'Zaimportowano {{count}} nowe dni ważenia.',
      many: 'Zaimportowano {{count}} nowych dni ważenia.',
      other: 'Zaimportowano {{count}} nowego dnia ważenia.',
    },
    noNewWeighIns: 'Nie znaleziono nowych ważeń. Dni zapisane już w FitFour pozostają bez zmian.',
    importFailed: 'Import nie powiódł się',
  },
};
