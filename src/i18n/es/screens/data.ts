import type { Translation } from '../../en';

/** Data & backup settings screen. */
export const data: Translation['data'] = {
  title: 'Datos y copia de seguridad',
  intro:
    'Tus datos viven solo en este dispositivo. Exporta una copia de seguridad con regularidad y guárdala en un lugar seguro (Archivos, iCloud Drive, Google Drive, correo).',
  backup: {
    section: 'Copia de seguridad',
    export: 'Exportar copia',
    restore: 'Restaurar copia',
    note: 'Las copias incluyen tu perfil, planes, entrenamientos, medidas y diario de comidas. Las fotos de progreso no se incluyen y se quedan en este dispositivo.',
  },
  icloud: {
    section: 'Copia en iCloud',
    frequency: 'Copia automática',
    off: 'Desactivada',
    daily: 'Diaria',
    weekly: 'Semanal',
    monthly: 'Mensual',
    lastBackup: 'Última copia: {{date}}',
    never: 'Aún no hay copia en iCloud',
    backupNow: 'Copiar a iCloud ahora',
    done: 'Guardado en iCloud Drive.',
    unavailable: 'Inicia sesión en iCloud y activa iCloud Drive en los Ajustes de iOS para usar esto.',
    note: 'Las copias se guardan en Archivos → iCloud Drive → FitFour, y se conservan las {{count}} más recientes. Se hacen al abrir la app. Para restaurar, toca “Restaurar copia” y elige un archivo de esa carpeta.',
  },
  gdrive: {
    section: 'Copia en Google Drive',
    intro: 'Guarda copias en tu propio Google Drive. FitFour solo puede ver los archivos que crea allí.',
    connect: 'Conectar Google Drive',
    connected: 'Google Drive conectado',
    connectedAs: 'Conectado: {{email}}',
    backupNow: 'Copiar a Google Drive ahora',
    restore: 'Restaurar desde Google Drive',
    done: 'Guardado en Google Drive.',
    noBackup: 'Aún no hay ninguna copia de FitFour en tu Google Drive.',
    disconnect: 'Desconectar',
    disconnectConfirm: {
      title: '¿Desconectar Google Drive?',
      message: 'Se detienen las copias automáticas a Google Drive. Las copias que ya están en Drive se quedan allí.',
    },
    note: 'Las copias se guardan en la carpeta “FitFour” de tu Google Drive, y se conservan las {{count}} más recientes. Se hacen al abrir la app.',
  },
  csv: {
    section: 'Exportar a hoja de cálculo',
    workouts: 'Entrenamientos',
    workoutsSubtitle: 'Cada serie completada',
    bodyWeight: 'Peso corporal',
    foodDiary: 'Diario de comidas',
  },
  danger: {
    section: 'Zona de peligro',
    deleteAll: 'Eliminar todos los datos',
  },
  restoreConfirm: {
    title: '¿Restaurar esta copia?',
    message:
      'Del {{date}}: {{workouts}} entrenamientos, {{plans}} planes, {{weighIns}} pesajes, {{foodEntries}} registros de comida.\n\nEsto reemplaza todos los datos actuales de este dispositivo (las fotos de progreso se conservan).',
    confirm: 'Reemplazar mis datos',
  },
  restored: {
    title: 'Restaurado',
    message: 'Tus datos se restauraron.',
  },
  wipeConfirm: {
    title: '¿Eliminar todos los datos?',
    message:
      'Elimina tu perfil, entrenamientos, planes, medidas, fotos y diario de comidas de este dispositivo. No se puede deshacer. Considera exportar una copia antes.',
    confirm: 'Eliminar todo',
  },
};
