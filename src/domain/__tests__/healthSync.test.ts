import { weightsByDay } from '../healthSync';

const at = (y: number, m: number, d: number, h: number) => new Date(y, m - 1, d, h);

describe('weightsByDay', () => {
  it('keeps the latest reading per local day, sorted by day', () => {
    const r = weightsByDay([
      { date: at(2026, 11, 26, 8), kg: 80.4, fromThisApp: false },
      { date: at(2026, 11, 25, 7), kg: 80.9, fromThisApp: false },
      { date: at(2026, 11, 26, 21), kg: 81.1, fromThisApp: false },
    ]);
    expect(r).toEqual([
      { day: '2026-11-25', kg: 80.9 },
      { day: '2026-11-26', kg: 81.1 },
    ]);
  });

  it('ignores Vyntro’s own samples (no round-trip duplicates) and implausible values', () => {
    const r = weightsByDay([
      { date: at(2026, 11, 26, 8), kg: 80, fromThisApp: true },
      { date: at(2026, 11, 27, 8), kg: 3, fromThisApp: false },
      { date: at(2026, 11, 28, 8), kg: 79.456, fromThisApp: false },
    ]);
    expect(r).toEqual([{ day: '2026-11-28', kg: 79.46 }]);
  });
});
