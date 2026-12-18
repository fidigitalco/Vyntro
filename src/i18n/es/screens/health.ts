import type { Translation } from '../../en';

/** Apple Health settings screen. */
export const health: Translation['health'] = {
  subtitle: 'Opcional — desactivado por defecto',
  connect: 'Conectar {{platform}}',
  connectDescription: 'Comparte entrenamientos y peso corporal entre FitFour y Apple Salud.',
  whatToSync: 'Qué sincronizar',
  saveWorkouts: {
    title: 'Guardar entrenamientos',
    description: 'Las sesiones completadas se guardan como Entrenamiento de fuerza con su hora de inicio y fin.',
  },
  saveWeight: {
    title: 'Guardar peso corporal',
    description: 'Los pesos que registras en FitFour también se guardan en Apple Salud.',
  },
  readWeight: {
    title: 'Leer peso corporal',
    description: 'Se importan los pesajes de básculas inteligentes u otras apps (uno por día).',
  },
  importNow: 'Importar peso ahora',
  lastImport: 'Última importación: {{date}}',
  notImported: 'Aún no se ha importado.',
  checkedOnOpen: 'Los pesajes nuevos también se revisan al abrir la app.',
  privacySection: 'Privacidad',
  privacyText:
    'Los datos de salud solo se mueven entre FitFour y Apple Salud en este dispositivo. Nunca se suben, venden ni usan para publicidad. Al desactivar esto se detiene la sincronización; los datos que ya están en Apple Salud se quedan allí y se pueden gestionar en la app Salud.',
  openHealthSettings: 'Abrir ajustes de la app Salud',
  alerts: {
    connectedTitle: 'Apple Salud conectado',
    importedDays: {
      one: 'Se importó {{count}} día de pesaje. ',
      other: 'Se importaron {{count}} días de pesaje. ',
    },
    manageAccess: 'Puedes cambiar lo que FitFour puede leer y escribir cuando quieras en la app Salud → Perfil → Apps → FitFour.',
    couldNotConnect: 'No se pudo conectar',
    importFinished: 'Importación terminada',
    importedNewDays: {
      one: 'Se importó {{count}} día de pesaje nuevo.',
      other: 'Se importaron {{count}} días de pesaje nuevos.',
    },
    noNewWeighIns: 'No se encontraron pesajes nuevos. Los días que ya registraste en FitFour se mantienen como están.',
    importFailed: 'Error al importar',
  },
};
