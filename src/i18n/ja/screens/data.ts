import type { Translation } from '../../en';

/** Data & backup settings screen. */
export const data: Translation['data'] = {
  title: 'データとバックアップ',
  intro:
    'データはこのデバイスにのみ保存されます。定期的にバックアップを書き出し、安全な場所（ファイル、iCloud Drive、Googleドライブ、メール）に保管してください。',
  backup: {
    section: 'バックアップ',
    export: 'バックアップを書き出す',
    restore: 'バックアップから復元',
    note: 'バックアップにはプロフィール、プラン、ワークアウト、測定値、食事日記が含まれます。進捗写真は含まれず、このデバイスに残ります。',
  },
  icloud: {
    section: 'iCloudバックアップ',
    frequency: '自動バックアップ',
    off: 'オフ',
    daily: '毎日',
    weekly: '毎週',
    monthly: '毎月',
    lastBackup: '前回のバックアップ：{{date}}',
    never: 'iCloudバックアップはまだありません',
    backupNow: '今すぐiCloudにバックアップ',
    done: 'iCloud Driveに保存しました。',
    unavailable: 'この機能を使うには、iOSの設定でiCloudにサインインし、iCloud Driveをオンにしてください。',
    note: 'バックアップは「ファイル」→ iCloud Drive → FitFourに保存され、最新の{{count}}件が保持されます。アプリを開いたときに実行されます。復元するには「バックアップから復元」をタップし、そのフォルダからファイルを選んでください。',
  },
  gdrive: {
    section: 'Googleドライブバックアップ',
    intro: 'ご自身のGoogleドライブにバックアップを保存します。FitFourが見られるのは、FitFourが作成したファイルだけです。',
    connect: 'Googleドライブに接続',
    connected: 'Googleドライブに接続済み',
    connectedAs: '接続中：{{email}}',
    backupNow: '今すぐGoogleドライブにバックアップ',
    restore: 'Googleドライブから復元',
    done: 'Googleドライブに保存しました。',
    noBackup: 'GoogleドライブにはまだFitFourのバックアップがありません。',
    disconnect: '接続を解除',
    disconnectConfirm: {
      title: 'Googleドライブとの接続を解除しますか？',
      message: 'Googleドライブへの自動バックアップが停止します。ドライブにあるバックアップはそのまま残ります。',
    },
    note: 'バックアップはGoogleドライブの「FitFour」フォルダに保存され、最新の{{count}}件が保持されます。アプリを開いたときに実行されます。',
  },
  csv: {
    section: 'スプレッドシートに書き出す',
    workouts: 'ワークアウト',
    workoutsSubtitle: '完了したすべてのセット',
    bodyWeight: '体重',
    foodDiary: '食事日記',
  },
  danger: {
    section: '危険な操作',
    deleteAll: '全データを削除',
  },
  restoreConfirm: {
    title: 'このバックアップを復元しますか？',
    message:
      '{{date}}時点：ワークアウト{{workouts}}件、プラン{{plans}}件、体重記録{{weighIns}}件、食事記録{{foodEntries}}件。\n\nこのデバイスの現在のデータはすべて置き換えられます（進捗写真は残ります）。',
    confirm: 'データを置き換える',
  },
  restored: {
    title: '復元しました',
    message: 'データを復元しました。',
  },
  wipeConfirm: {
    title: '全データを削除しますか？',
    message:
      'このデバイスからプロフィール、ワークアウト、プラン、測定値、写真、食事日記が削除されます。この操作は元に戻せません。先にバックアップを書き出すことをおすすめします。',
    confirm: 'すべて削除',
  },
};
