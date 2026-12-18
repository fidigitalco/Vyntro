import type { Translation } from '../../en';

/** Data & backup settings screen. */
export const data: Translation['data'] = {
  title: 'Dati e backup',
  intro:
    'I tuoi dati sono solo su questo dispositivo. Esporta un backup regolarmente e conservalo in un posto sicuro (File, iCloud Drive, Google Drive, email).',
  backup: {
    section: 'Backup',
    export: 'Esporta backup',
    restore: 'Ripristina da backup',
    note: 'I backup includono profilo, piani, allenamenti, misure e diario alimentare. Le foto dei progressi non sono incluse e restano su questo dispositivo.',
  },
  icloud: {
    section: 'Backup iCloud',
    frequency: 'Backup automatico',
    off: 'No',
    daily: 'Ogni giorno',
    weekly: 'Ogni settimana',
    monthly: 'Ogni mese',
    lastBackup: 'Ultimo backup: {{date}}',
    never: 'Ancora nessun backup iCloud',
    backupNow: 'Backup su iCloud ora',
    done: 'Salvato su iCloud Drive.',
    unavailable: 'Accedi a iCloud e attiva iCloud Drive nelle Impostazioni di iOS per usare questa funzione.',
    note: 'I backup vengono salvati in File → iCloud Drive → FitFour e vengono conservati i {{count}} più recenti. Partono quando apri l’app. Per ripristinare, tocca “Ripristina da backup” e scegli un file da quella cartella.',
  },
  gdrive: {
    section: 'Backup Google Drive',
    intro: 'Salva i backup nel tuo Google Drive. FitFour può vedere solo i file che crea lì.',
    connect: 'Collega Google Drive',
    connected: 'Google Drive collegato',
    connectedAs: 'Collegato: {{email}}',
    backupNow: 'Backup su Google Drive ora',
    restore: 'Ripristina da Google Drive',
    done: 'Salvato su Google Drive.',
    noBackup: 'Non c’è ancora nessun backup FitFour nel tuo Google Drive.',
    disconnect: 'Scollega',
    disconnectConfirm: {
      title: 'Scollegare Google Drive?',
      message: 'I backup automatici su Google Drive si interrompono. I backup già presenti in Drive restano lì.',
    },
    note: 'I backup vengono salvati nella cartella “FitFour” del tuo Google Drive e vengono conservati i {{count}} più recenti. Partono quando apri l’app.',
  },
  csv: {
    section: 'Esporta foglio di calcolo',
    workouts: 'Allenamenti',
    workoutsSubtitle: 'Ogni serie completata',
    bodyWeight: 'Peso corporeo',
    foodDiary: 'Diario alimentare',
  },
  danger: {
    section: 'Zona pericolosa',
    deleteAll: 'Elimina tutti i dati',
  },
  restoreConfirm: {
    title: 'Ripristinare questo backup?',
    message:
      'Del {{date}}: {{workouts}} allenamenti, {{plans}} piani, {{weighIns}} pesate, {{foodEntries}} voci alimentari.\n\nSostituisce tutti i dati attuali su questo dispositivo (le foto dei progressi vengono mantenute).',
    confirm: 'Sostituisci i miei dati',
  },
  restored: {
    title: 'Ripristinato',
    message: 'I tuoi dati sono stati ripristinati.',
  },
  wipeConfirm: {
    title: 'Eliminare tutti i dati?',
    message:
      'Elimina profilo, allenamenti, piani, misure, foto e diario alimentare da questo dispositivo. Non si può annullare. Valuta prima di esportare un backup.',
    confirm: 'Elimina tutto',
  },
};
