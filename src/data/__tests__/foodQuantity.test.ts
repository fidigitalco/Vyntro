import { GENERIC_FOODS } from '../foods';
import { gramsFor, parseFoodQuantity as p } from '../foodQuantity';
import { searchGenericFoods } from '../foodSearch';

const egg = GENERIC_FOODS.find((g) => g.id === 'egg_whole')!;

describe('typed food amounts', () => {
  it.each([
    ['3 yumurta', { name: 'yumurta', count: 3, portion: null, grams: null }],
    ['üç yumurta', { name: 'yumurta', count: 3, portion: null, grams: null }],
    ['yumurta 3', { name: 'yumurta', count: 3, portion: null, grams: null }],
    ['3 ədəd yumurta', { name: 'yumurta', count: 3, portion: 'piece', grams: null }],
    ['2 adet yumurta', { name: 'yumurta', count: 2, portion: 'piece', grams: null }],
    ['3x egg', { name: 'egg', count: 3, portion: null, grams: null }],
    ['3 яйца', { name: 'яйца', count: 3, portion: null, grams: null }],
    ['200 q toyuq', { name: 'toyuq', count: null, portion: null, grams: 200 }],
    ['200g chicken breast', { name: 'chicken breast', count: null, portion: null, grams: 200 }],
    ['toyuq 150 qram', { name: 'toyuq', count: null, portion: null, grams: 150 }],
    ['1,5 stəkan süd', { name: 'süd', count: 1.5, portion: 'glass', grams: null }],
    ['2 dilim çörək', { name: 'çörək', count: 2, portion: 'slice', grams: null }],
    ['1 çay qaşığı bal', { name: 'bal', count: 1, portion: 'tsp', grams: null }],
    ['0.5 kg mal əti', { name: 'mal əti', count: null, portion: null, grams: 500 }],
  ])('%s', (text, expected) => {
    expect(p(text)).toEqual(expected);
  });

  it('leaves plain names and lone numbers alone', () => {
    expect(p('yumurta')).toEqual({ name: 'yumurta', count: null, portion: null, grams: null });
    expect(p('7up')).toEqual({ name: '7up', count: null, portion: null, grams: null });
    expect(p('3')).toEqual({ name: '3', count: null, portion: null, grams: null });
  });

  it('turns 3 eggs into 150 g and finds the egg offline', () => {
    const q = p('3 yumurta');
    expect(searchGenericFoods(q.name, 'az')[0].id).toBe('egg_whole');
    const grams = gramsFor(egg, q)!;
    expect(grams).toBe(150);
    // 143 kcal and 12.6 g protein per 100 g.
    expect(Math.round((egg.per100g.kcal * grams) / 100)).toBe(215);
    expect(Math.round((egg.per100g.protein * grams) / 10) / 10).toBe(18.9);
  });
});
