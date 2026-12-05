import type { Translation } from '../en';

/** Starter plan names, descriptions and day names. */
export const templates: Translation['templates'] = {
  plans: {
    fb2: { name: '全身 · 2 天', description: '每周两次全身训练。简单、可持续的起点。' },
    fb3: { name: '全身 · 3 天', description: '每周三次全身训练，每次之间休息一天。非常适合新手。' },
    ul4: { name: '上肢 / 下肢 · 4 天', description: '两天上肢、两天下肢，每个肌群每周练两次。' },
    bw3: { name: '自重 · 3 天', description: '几乎不需要器材的全身训练。先增加次数，再换更难的变式。' },
    db3: { name: '哑铃全身 · 3 天', description: '只用哑铃和训练凳的三次全身训练。' },
    ppl3: { name: 'Push / Pull / Legs · 3 天', description: '每次训练专注一种动作模式。每个肌群每周练一次。' },
    pplul5: { name: 'PPL + 上/下肢 · 5 天', description: '推、拉、腿，之后是上肢日和下肢日。适合有经验的训练者。' },
  },
  days: {
    fullBodyA: '全身 A',
    fullBodyB: '全身 B',
    fullBodyC: '全身 C',
    upperA: '上肢 A',
    upperB: '上肢 B',
    lowerA: '下肢 A',
    lowerB: '下肢 B',
    bodyweightA: '自重 A',
    bodyweightB: '自重 B',
    bodyweightC: '自重 C',
    dumbbellA: '哑铃 A',
    dumbbellB: '哑铃 B',
    dumbbellC: '哑铃 C',
    push: '推',
    pull: '拉',
    legs: '腿',
    upper: '上肢',
    lower: '下肢',
  },
};
