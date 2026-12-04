/** Data & backup settings screen. */
export const data = {
  title: 'Data & backup',
  intro:
    'Your data lives only on this device. Export a backup regularly and keep it somewhere safe (Files, iCloud Drive, Google Drive, email).',
  backup: {
    section: 'Backup',
    export: 'Export backup (.json)',
    restore: 'Restore from backup',
    note: 'Backups include your profile, plans, workouts, measurements and food diary. Progress photos are not included and stay on this device.',
  },
  icloud: {
    section: 'iCloud backup',
    frequency: 'Automatic backup',
    off: 'Off',
    daily: 'Daily',
    weekly: 'Weekly',
    monthly: 'Monthly',
    lastBackup: 'Last backup: {{date}}',
    never: 'No iCloud backup yet',
    backupNow: 'Back up to iCloud now',
    done: 'Saved to iCloud Drive.',
    unavailable: 'Sign in to iCloud and turn on iCloud Drive in iOS Settings to use this.',
    note: 'Backups are saved in Files → iCloud Drive → Vyntro, and the newest {{count}} are kept. They run when you open the app. To restore, tap “Restore from backup” and pick a file from that folder.',
  },
  gdrive: {
    section: 'Google Drive backup',
    intro: 'Save backups to your own Google Drive. Vyntro can only see the files it creates there.',
    connect: 'Connect Google Drive',
    connected: 'Google Drive connected',
    connectedAs: 'Connected: {{email}}',
    backupNow: 'Back up to Google Drive now',
    restore: 'Restore from Google Drive',
    done: 'Saved to Google Drive.',
    noBackup: 'There is no Vyntro backup in your Google Drive yet.',
    disconnect: 'Disconnect',
    disconnectConfirm: {
      title: 'Disconnect Google Drive?',
      message: 'Automatic backups to Google Drive stop. Backups already in Drive stay there.',
    },
    note: 'Backups are saved in the “Vyntro” folder in your Google Drive, and the newest {{count}} are kept. They run when you open the app.',
  },
  csv: {
    section: 'Spreadsheet export',
    workouts: 'Workouts (.csv)',
    workoutsSubtitle: 'Every completed set',
    bodyWeight: 'Body weight (.csv)',
    foodDiary: 'Food diary (.csv)',
  },
  danger: {
    section: 'Danger zone',
    deleteAll: 'Delete all data',
  },
  restoreConfirm: {
    title: 'Restore this backup?',
    message:
      'From {{date}}: {{workouts}} workouts, {{plans}} plans, {{weighIns}} weigh-ins, {{foodEntries}} food entries.\n\nThis replaces all current data on this device (progress photos are kept).',
    confirm: 'Replace my data',
  },
  restored: {
    title: 'Restored',
    message: 'Your data has been restored.',
  },
  wipeConfirm: {
    title: 'Delete all data?',
    message:
      'Deletes your profile, workouts, plans, measurements, photos and food diary from this device. This can’t be undone. Consider exporting a backup first.',
    confirm: 'Delete everything',
  },
};
