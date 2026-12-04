import { per100, scaled, toDrafts } from '../foodAi';
import { isDue } from '../icloudBackup';

describe('AI food drafts', () => {
  const item = { name: 'Şor', grams: 150, calories: 240, proteinG: 25.5, carbsG: 6, fatG: 13.5, confidence: 0.6 };

  it('converts an estimate to per-100 g values', () => {
    expect(per100(item)).toEqual({ calories: 160, proteinG: 17, carbsG: 4, fatG: 9 });
  });

  it('scales nutrition with the grams the user picks', () => {
    const [d] = toDrafts([item]);
    expect(d.amountG).toBe(150);
    expect(scaled({ ...d, amountG: 300 })).toEqual({ calories: 480, proteinG: 51 });
  });

  it('falls back to 100 g when the model gives no amount', () => {
    const [d] = toDrafts([{ ...item, grams: 0, calories: 90 }]);
    expect(d.amountG).toBe(100);
    expect(per100(d).calories).toBe(90);
  });
});

describe('iCloud backup schedule', () => {
  const now = Date.parse('2026-12-03T12:00:00Z');
  const ago = (h: number) => new Date(now - h * 3600_000).toISOString();

  it('never runs when off, and runs first time when on', () => {
    expect(isDue({ frequency: 'off', lastAt: null }, now)).toBe(false);
    expect(isDue({ frequency: 'weekly', lastAt: null }, now)).toBe(true);
  });

  it('respects the chosen interval', () => {
    expect(isDue({ frequency: 'daily', lastAt: ago(23) }, now)).toBe(true);
    expect(isDue({ frequency: 'daily', lastAt: ago(12) }, now)).toBe(false);
    expect(isDue({ frequency: 'weekly', lastAt: ago(24 * 3) }, now)).toBe(false);
    expect(isDue({ frequency: 'weekly', lastAt: ago(24 * 7) }, now)).toBe(true);
    expect(isDue({ frequency: 'monthly', lastAt: ago(24 * 20) }, now)).toBe(false);
    expect(isDue({ frequency: 'monthly', lastAt: ago(24 * 30) }, now)).toBe(true);
  });
});
