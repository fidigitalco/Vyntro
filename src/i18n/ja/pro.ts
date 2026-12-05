import type { Translation } from '../en';

/** Pro features, subscription disclosure and the paywall screen. */
export const pro: Translation['pro'] = {
  features: {
    plans: { title: '無制限のワークアウトプログラム', description: '無料版はアクティブなプログラム{{limit}}件まで。' },
    history: { title: 'すべてのワークアウト履歴', description: '記録したすべてのワークアウトを表示。無料版は直近{{days}}日分のみ表示し、それより前の記録も保存されたままです。' },
    ai: { title: 'AIリクエストを増量', description: 'AIコーチへの質問と食事スキャンを毎月たっぷり利用できます。' },
    photos: { title: '進捗写真を増量', description: '長期間の写真で変化を記録できます。' },
    measurements: { title: '無制限の身体測定', description: '好きなだけ身体測定を記録できます。' },
    stats: { title: '高度な統計とレポート', description: '筋群別ボリューム、筋力の推移、長期間のグラフ、詳細な週間レポート。' },
    templates: { title: 'プランテンプレートを追加', description: 'Push/Pull/Legs、5日分割、ダンベルのみのプラン。' },
    compare: { title: '測定と写真の比較', description: '任意の2つの日付を並べて比較できます。' },
    csv: { title: 'CSVエクスポート', description: 'ワークアウト、体重、栄養をスプレッドシート向けに書き出せます。' },
  },
  disclosure:
    '月額・年額プランは、現在の期間終了の24時間前までにキャンセルしない限り自動更新されます。更新料金は期間終了前の24時間以内に請求されます。App StoreまたはGoogle Playのアカウント設定からいつでも管理・キャンセルできます。買い切りは1回限りの購入です。Proが終了してもデータは削除されません。すべてのデータはこのデバイスに残り、無料版の制限が再び適用されます。',
};
