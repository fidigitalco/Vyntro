import type { Translation } from '../../en';

/** Data & backup settings screen. */
export const data: Translation['data'] = {
  title: 'Dane i kopia',
  intro:
    'Twoje dane są tylko na tym urządzeniu. Regularnie eksportuj kopię zapasową i trzymaj ją w bezpiecznym miejscu (Pliki, iCloud Drive, Dysk Google, e-mail).',
  backup: {
    section: 'Kopia zapasowa',
    export: 'Eksportuj kopię',
    restore: 'Przywróć z kopii',
    note: 'Kopie obejmują profil, plany, treningi, pomiary i dziennik jedzenia. Zdjęcia postępów nie są uwzględniane i zostają na tym urządzeniu.',
  },
  icloud: {
    section: 'Kopia w iCloud',
    frequency: 'Automatyczna kopia',
    off: 'Wył.',
    daily: 'Codziennie',
    weekly: 'Co tydzień',
    monthly: 'Co miesiąc',
    lastBackup: 'Ostatnia kopia: {{date}}',
    never: 'Brak kopii w iCloud',
    backupNow: 'Zrób kopię w iCloud',
    done: 'Zapisano w iCloud Drive.',
    unavailable: 'Zaloguj się do iCloud i włącz iCloud Drive w Ustawieniach iOS, by z tego korzystać.',
    note: 'Kopie są zapisywane w Pliki → iCloud Drive → FitFour; zachowywanych jest {{count}} najnowszych. Tworzą się po otwarciu aplikacji. Aby przywrócić, dotknij „Przywróć z kopii” i wybierz plik z tego folderu.',
  },
  gdrive: {
    section: 'Kopia na Dysku Google',
    intro: 'Zapisuj kopie na własnym Dysku Google. FitFour widzi tylko pliki, które sam tam tworzy.',
    connect: 'Połącz Dysk Google',
    connected: 'Dysk Google połączony',
    connectedAs: 'Połączono: {{email}}',
    backupNow: 'Zrób kopię na Dysku Google',
    restore: 'Przywróć z Dysku Google',
    done: 'Zapisano na Dysku Google.',
    noBackup: 'Na Twoim Dysku Google nie ma jeszcze kopii FitFour.',
    disconnect: 'Odłącz',
    disconnectConfirm: {
      title: 'Odłączyć Dysk Google?',
      message: 'Automatyczne kopie na Dysk Google zostaną wstrzymane. Kopie już zapisane na Dysku zostaną.',
    },
    note: 'Kopie są zapisywane w folderze „FitFour” na Twoim Dysku Google; zachowywanych jest {{count}} najnowszych. Tworzą się po otwarciu aplikacji.',
  },
  csv: {
    section: 'Eksport do arkusza',
    workouts: 'Treningi',
    workoutsSubtitle: 'Każda wykonana seria',
    bodyWeight: 'Masa ciała',
    foodDiary: 'Dziennik jedzenia',
  },
  danger: {
    section: 'Strefa zagrożenia',
    deleteAll: 'Usuń wszystkie dane',
  },
  restoreConfirm: {
    title: 'Przywrócić tę kopię?',
    message:
      'Z dnia {{date}}: treningi: {{workouts}}, plany: {{plans}}, ważenia: {{weighIns}}, wpisy jedzenia: {{foodEntries}}.\n\nTo zastąpi wszystkie obecne dane na tym urządzeniu (zdjęcia postępów zostaną).',
    confirm: 'Zastąp moje dane',
  },
  restored: {
    title: 'Przywrócono',
    message: 'Twoje dane zostały przywrócone.',
  },
  wipeConfirm: {
    title: 'Usunąć wszystkie dane?',
    message:
      'Usuwa profil, treningi, plany, pomiary, zdjęcia i dziennik jedzenia z tego urządzenia. Tego nie da się cofnąć. Najpierw rozważ eksport kopii.',
    confirm: 'Usuń wszystko',
  },
};
