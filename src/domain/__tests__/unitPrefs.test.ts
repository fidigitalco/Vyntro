import {
  formatEnergy,
  formatHeight,
  formatWater,
  fromDisplayEnergy,
  fromDisplayWater,
  kcalToKj,
  kjToKcal,
  presetOf,
  resolveUnits,
  toDisplayEnergy,
  toDisplayWater,
  UNIT_PRESETS,
  unitsSummary,
  waterNumber,
} from '../units';

describe('energy units', () => {
  it('converts kcal ↔ kJ (1 kcal = 4.184 kJ)', () => {
    expect(kcalToKj(1)).toBeCloseTo(4.184);
    expect(kjToKcal(4.184)).toBeCloseTo(1);
    expect(toDisplayEnergy(2000, 'kj')).toBe(8368);
    expect(toDisplayEnergy(2000, 'kcal')).toBe(2000);
    expect(fromDisplayEnergy(8368, 'kj')).toBeCloseTo(2000);
  });

  it('round-trips whole kcal targets through kJ without drift', () => {
    for (const kcal of [1200, 1847, 2500, 3999]) expect(Math.round(fromDisplayEnergy(toDisplayEnergy(kcal, 'kj'), 'kj'))).toBe(kcal);
  });

  it('formats with the unit', () => {
    expect(formatEnergy(2100.4, 'kcal')).toBe('2100 kcal');
    expect(formatEnergy(100, 'kj')).toBe('418 kJ');
  });
});

describe('water units', () => {
  it('shows ml, litres with 1–2 decimals, or fl oz', () => {
    expect(toDisplayWater(2500, 'ml')).toBe(2500);
    expect(toDisplayWater(2250, 'l')).toBe(2.25);
    expect(waterNumber(2000, 'l')).toBe('2.0');
    expect(waterNumber(2500, 'l')).toBe('2.5');
    expect(waterNumber(2250, 'l')).toBe('2.25');
    expect(toDisplayWater(2366, 'floz')).toBe(80);
    expect(formatWater(500, 'ml')).toBe('500 ml');
    expect(formatWater(1500, 'l')).toBe('1.5 L');
  });

  it('converts typed amounts back to whole ml', () => {
    expect(fromDisplayWater(250, 'ml')).toBe(250);
    expect(fromDisplayWater(0.5, 'l')).toBe(500);
    expect(fromDisplayWater(8, 'floz')).toBe(237);
  });
});

describe('height', () => {
  it('shows cm or ft/in', () => {
    expect(formatHeight(180, 'cm')).toBe('180 cm');
    expect(formatHeight(180, 'in')).toBe('5 ft 11 in');
    expect(formatHeight(182.6, 'in')).toBe('6 ft 0 in');
  });
});

describe('unit presets', () => {
  it('has Metric and Imperial presets', () => {
    expect(UNIT_PRESETS.metric).toEqual({ weight: 'kg', length: 'cm', distance: 'km', water: 'ml', energy: 'kcal' });
    expect(UNIT_PRESETS.imperial).toEqual({ weight: 'lb', length: 'in', distance: 'mi', water: 'floz', energy: 'kcal' });
  });

  it('derives units from the profile preset when none were saved', () => {
    expect(resolveUnits(null, 'imperial')).toEqual(UNIT_PRESETS.imperial);
    expect(resolveUnits(undefined, 'metric')).toEqual(UNIT_PRESETS.metric);
  });

  it('lets saved per-metric choices win, filling the rest from the preset', () => {
    expect(resolveUnits({ energy: 'kj', water: 'l' }, 'metric')).toEqual({ ...UNIT_PRESETS.metric, energy: 'kj', water: 'l' });
    expect(resolveUnits({ weight: 'kg' }, 'imperial')).toEqual({ ...UNIT_PRESETS.imperial, weight: 'kg' });
  });

  it('ignores unknown saved values', () => {
    expect(resolveUnits({ weight: 'stone' as never }, 'metric').weight).toBe('kg');
  });

  it('recognises a preset or a custom mix', () => {
    expect(presetOf(UNIT_PRESETS.metric)).toBe('metric');
    expect(presetOf(UNIT_PRESETS.imperial)).toBe('imperial');
    expect(presetOf({ ...UNIT_PRESETS.metric, energy: 'kj' })).toBeNull();
  });

  it('summarises units for the Profile row', () => {
    expect(unitsSummary(UNIT_PRESETS.metric)).toBe('kg · cm · km · kcal · ml');
    expect(unitsSummary(UNIT_PRESETS.imperial)).toBe('lb · ft/in · mi · kcal · fl oz');
  });
});
