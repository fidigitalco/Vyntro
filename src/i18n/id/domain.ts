import type { Translation } from '../en';

/** Text produced by domain logic: progression explanations, workout summaries, PRs, notifications. */
export const progression: Translation['progression'] = {
  noHistory: 'Belum ada sesi sebelumnya. Pilih beban yang bisa Anda angkat {{repMin}}–{{repMax}} repetisi dengan kontrol yang baik.',
  topRangeHighEffort:
    'Anda mencapai batas atas rentang repetisi, tetapi usahanya hampir maksimal. Ulangi beban ini sampai terasa lebih ringan.',
  topRange: 'Terakhir kali Anda mencapai batas atas rentang repetisi di semua set.',
  topRangeAssisted: 'Terakhir kali Anda mencapai batas atas rentang repetisi di semua set. Coba kurangi sedikit bantuannya.',
  twoSessionsBelow: 'Dua sesi berturut-turut sebagian besar di bawah target dengan beban ini. Turunkan sedikit agar kembali masuk rentang.',
  belowRange: 'Sebagian besar set di bawah rentang repetisi target. Ulangi beban ini dan usahakan tetap dalam rentang.',
  fewerReps: 'Total repetisi Anda lebih sedikit dari sesi sebelumnya dengan beban ini. Ulangi dulu, jangan tambah beban.',
  fewerSets: 'Anda menyelesaikan {{done}} dari {{target}} set yang direncanakan dengan beban ini. Ulangi dan usahakan menyelesaikan semua set.',
  addReps: 'Pertahankan beban yang sama dan coba tambah satu repetisi sebelum menaikkan berat.',
};

export const summary: Translation['summary'] = {
  setsAcross: '{{sets}} dari {{exercises}}',
  inMinutes: 'dalam {{minutes}} mnt',
  volumeSame: 'Volume kurang lebih sama dengan sesi lalu.',
  volumeUp: 'Volume naik {{pct}}% dibanding sesi lalu.',
  volumeDown: 'Volume turun {{pct}}% dibanding sesi lalu.',
  prs: { one: '{{count}} rekor pribadi.', other: '{{count}} rekor pribadi.' },
};

export const notifications: Translation['notifications'] = {
  channelReminders: 'Pengingat',
  channelRest: 'Timer istirahat',
  trainingDayTitle: 'Hari latihan',
  trainingDayBody: '{{name}} dijadwalkan hari ini.',
  weighInTitle: 'Timbang badan',
  weighInBody: 'Catat berat badan Anda jika ingin memantau trennya.',
  foodLogTitle: 'Catatan makanan',
  foodLogBody: 'Pengingat singkat untuk mencatat makanan hari ini, jika Anda mencatatnya.',
  restTitle: 'Istirahat selesai',
  restBody: 'Siap untuk set berikutnya.',
};

export const defaults: Translation['defaults'] = {
  workoutName: 'Latihan',
  planName: 'Program saya',
  dayName: 'Hari {{n}}',
  copySuffix: '{{name}} (salinan)',
};
