import type { Translation } from '../../en';

/** Apple Health settings screen. */
export const health: Translation['health'] = {
  subtitle: '任意・初期設定はオフ',
  connect: '{{platform}}に接続',
  connectDescription: 'FitFourとApple Healthの間でワークアウトと体重を共有します。',
  whatToSync: '同期する項目',
  saveWorkouts: {
    title: 'ワークアウトを保存',
    description: '完了したワークアウトは開始・終了時刻とともに「筋力トレーニング」として保存されます。',
  },
  saveWeight: {
    title: '体重を保存',
    description: 'FitFourで記録した体重はApple Healthにも保存されます。',
  },
  readWeight: {
    title: '体重を読み込む',
    description: '体組成計や他のアプリの体重記録を取り込みます（1日1件）。',
  },
  importNow: '今すぐ体重を取り込む',
  lastImport: '前回の取り込み：{{date}}',
  notImported: 'まだ取り込んでいません。',
  checkedOnOpen: 'アプリを開いたときにも新しい体重記録を確認します。',
  privacySection: 'プライバシー',
  privacyText:
    'ヘルスケアデータは、このデバイス上でFitFourとApple Healthの間でのみやり取りされます。アップロード、販売、広告への利用は一切ありません。オフにすると同期が停止します。Apple Healthにすでにあるデータはそのまま残り、ヘルスケアアプリで管理できます。',
  openHealthSettings: 'ヘルスケアの設定を開く',
  alerts: {
    connectedTitle: 'Apple Healthに接続しました',
    importedDays: {
      one: '{{count}}日分の体重を取り込みました。',
      other: '{{count}}日分の体重を取り込みました。',
    },
    manageAccess: 'FitFourが読み書きできる項目は、ヘルスケアアプリ →プロフィール → App → FitFourでいつでも変更できます。',
    couldNotConnect: '接続できませんでした',
    importFinished: '取り込み完了',
    importedNewDays: {
      one: '新しく{{count}}日分の体重を取り込みました。',
      other: '新しく{{count}}日分の体重を取り込みました。',
    },
    noNewWeighIns: '新しい体重記録はありません。FitFourで記録済みの日はそのまま保持されます。',
    importFailed: '取り込みに失敗しました',
  },
};
