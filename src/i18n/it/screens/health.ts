import type { Translation } from '../../en';

/** Apple Health settings screen. */
export const health: Translation['health'] = {
  subtitle: 'Facoltativo, disattivato di default',
  connect: 'Collega {{platform}}',
  connectDescription: 'Condividi allenamenti e peso corporeo tra FitFour e Apple Salute.',
  whatToSync: 'Cosa sincronizzare',
  saveWorkouts: {
    title: 'Salva allenamenti',
    description: 'Le sessioni completate vengono salvate come Allenamento di forza con ora di inizio e fine.',
  },
  saveWeight: {
    title: 'Salva peso corporeo',
    description: 'Il peso che registri in FitFour viene salvato anche in Apple Salute.',
  },
  readWeight: {
    title: 'Leggi peso corporeo',
    description: 'Le pesate da bilance smart o altre app vengono importate (una al giorno).',
  },
  importNow: 'Importa peso ora',
  lastImport: 'Ultima importazione: {{date}}',
  notImported: 'Non ancora importato.',
  checkedOnOpen: 'Le nuove pesate vengono controllate anche all’apertura dell’app.',
  privacySection: 'Privacy',
  privacyText:
    'I dati sulla salute passano solo tra FitFour e Apple Salute su questo dispositivo. Non vengono mai caricati, venduti o usati per pubblicità. Disattivando questa opzione la sincronizzazione si ferma; i dati già in Apple Salute restano lì e si gestiscono nell’app Salute.',
  openHealthSettings: 'Apri impostazioni di Salute',
  alerts: {
    connectedTitle: 'Apple Salute collegato',
    importedDays: {
      one: 'Importato {{count}} giorno di pesata. ',
      other: 'Importati {{count}} giorni di pesata. ',
    },
    manageAccess: 'Puoi cambiare in qualsiasi momento cosa FitFour può leggere e scrivere nell’app Salute → Profilo → App → FitFour.',
    couldNotConnect: 'Impossibile collegare',
    importFinished: 'Importazione completata',
    importedNewDays: {
      one: 'Importato {{count}} nuovo giorno di pesata.',
      other: 'Importati {{count}} nuovi giorni di pesata.',
    },
    noNewWeighIns: 'Nessuna nuova pesata trovata. I giorni già registrati in FitFour restano invariati.',
    importFailed: 'Importazione non riuscita',
  },
};
