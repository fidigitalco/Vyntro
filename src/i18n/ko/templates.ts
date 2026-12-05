import type { Translation } from '../en';

/** Starter plan names, descriptions and day names. */
export const templates: Translation['templates'] = {
  plans: {
    fb2: { name: '전신 · 2일', description: '주 2회 전신 운동. 간단하고 지속 가능한 시작점이에요.' },
    fb3: { name: '전신 · 3일', description: '사이사이 휴식일을 둔 주 3회 전신 운동. 초보자에게 좋아요.' },
    ul4: { name: '상체 / 하체 · 4일', description: '상체 2일, 하체 2일로 모든 근육을 주 2회 단련해요.' },
    bw3: { name: '맨몸 · 3일', description: '장비가 거의 없어도 되는 전신 운동. 반복 수를 늘린 뒤 더 어려운 변형으로 넘어가요.' },
    db3: { name: '덤벨 전신 · 3일', description: '덤벨과 벤치만으로 하는 주 3회 전신 운동.' },
    ppl3: { name: 'Push / Pull / Legs · 3일', description: '세션마다 하나의 동작 패턴에 집중해요. 각 근육을 주 1회 단련해요.' },
    pplul5: { name: 'PPL + 상체/하체 · 5일', description: 'Push, Pull, Legs 후 상체와 하체 운동. 경험 많은 리프터용이에요.' },
  },
  days: {
    fullBodyA: '전신 A',
    fullBodyB: '전신 B',
    fullBodyC: '전신 C',
    upperA: '상체 A',
    upperB: '상체 B',
    lowerA: '하체 A',
    lowerB: '하체 B',
    bodyweightA: '맨몸 A',
    bodyweightB: '맨몸 B',
    bodyweightC: '맨몸 C',
    dumbbellA: '덤벨 A',
    dumbbellB: '덤벨 B',
    dumbbellC: '덤벨 C',
    push: 'Push',
    pull: 'Pull',
    legs: 'Legs',
    upper: '상체',
    lower: '하체',
  },
};
