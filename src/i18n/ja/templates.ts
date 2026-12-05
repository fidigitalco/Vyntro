import type { Translation } from '../en';

/** Starter plan names, descriptions and day names. */
export const templates: Translation['templates'] = {
  plans: {
    fb2: { name: '全身 · 週2日', description: '週2回の全身トレーニング。シンプルで続けやすい入門プランです。' },
    fb3: { name: '全身 · 週3日', description: '間に休養日を挟んだ週3回の全身トレーニング。初心者に最適です。' },
    ul4: { name: '上半身 / 下半身 · 週4日', description: '上半身2日・下半身2日で、各筋肉を週2回鍛えます。' },
    bw3: { name: '自重 · 週3日', description: '器具をほとんど使わない全身トレーニング。回数を増やし、より難しいバリエーションへ進みます。' },
    db3: { name: 'ダンベル全身 · 週3日', description: 'ダンベルとベンチだけで行う週3回の全身トレーニング。' },
    ppl3: { name: 'Push / Pull / Legs · 週3日', description: '各日1つの動作パターンに集中。各筋肉を週1回鍛えます。' },
    pplul5: { name: 'PPL + 上半身/下半身 · 週5日', description: 'Push、Pull、Legsの後に上半身と下半身の日。経験者向けです。' },
  },
  days: {
    fullBodyA: '全身 A',
    fullBodyB: '全身 B',
    fullBodyC: '全身 C',
    upperA: '上半身 A',
    upperB: '上半身 B',
    lowerA: '下半身 A',
    lowerB: '下半身 B',
    bodyweightA: '自重 A',
    bodyweightB: '自重 B',
    bodyweightC: '自重 C',
    dumbbellA: 'ダンベル A',
    dumbbellB: 'ダンベル B',
    dumbbellC: 'ダンベル C',
    push: 'Push',
    pull: 'Pull',
    legs: 'Legs',
    upper: '上半身',
    lower: '下半身',
  },
};
