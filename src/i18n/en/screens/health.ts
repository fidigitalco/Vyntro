/** Apple Health settings screen. */
export const health = {
  subtitle: 'Optional — off by default',
  connect: 'Connect {{platform}}',
  connectDescription: 'Share workouts and body weight between FitFour and Apple Health.',
  whatToSync: 'What to sync',
  saveWorkouts: {
    title: 'Save workouts',
    description: 'Completed sessions are saved as Strength Training with their start and end time.',
  },
  saveWeight: {
    title: 'Save body weight',
    description: 'Weights you log in FitFour are also saved to Apple Health.',
  },
  readWeight: {
    title: 'Read body weight',
    description: 'Weigh-ins from smart scales or other apps are imported (one per day).',
  },
  importNow: 'Import weight now',
  lastImport: 'Last import: {{date}}',
  notImported: 'Not imported yet.',
  checkedOnOpen: 'New weigh-ins are also checked when the app opens.',
  privacySection: 'Privacy',
  privacyText:
    'Health data moves only between FitFour and Apple Health on this device. It is never uploaded, sold or used for advertising. Turning this off stops syncing; data already in Apple Health stays there and can be managed in the Health app.',
  openHealthSettings: 'Open Health app settings',
  alerts: {
    connectedTitle: 'Apple Health connected',
    importedDays: {
      one: 'Imported {{count}} weigh-in day. ',
      other: 'Imported {{count}} weigh-in days. ',
    },
    manageAccess: 'You can change what FitFour may read and write any time in the Health app → Profile → Apps → FitFour.',
    couldNotConnect: 'Could not connect',
    importFinished: 'Import finished',
    importedNewDays: {
      one: 'Imported {{count}} new weigh-in day.',
      other: 'Imported {{count}} new weigh-in days.',
    },
    noNewWeighIns: 'No new weigh-ins found. Days you already logged in FitFour are kept as they are.',
    importFailed: 'Import failed',
  },
};
