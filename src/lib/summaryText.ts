import { equipmentLabel, experienceLabel, focusSummary, goalLabel } from '../domain/labels';
import { energyUnit, formatHeight, formatSignedWeight, formatWeight, toDisplayEnergy, type Units } from '../domain/units';
import { formatDay, translate } from '../i18n';
import type { UserSnapshot } from '../services/userSnapshot';

type Line = [label: string, value: string | null];

/** Plain-text summary for the system share sheet (current language). */
export function summaryText(s: UserSnapshot, units: Units): string {
  const t = translate;
  const g = t('common.units.g');
  const amount = (v: number, target: number | null, unit: string) =>
    target ? t('me.ofTarget', { value: Math.round(v), target, unit }) : t('me.noTarget', { value: Math.round(v), unit });
  const energy = (kcal: number) => toDisplayEnergy(kcal, units.energy);

  const section = (title: string, lines: Line[]) =>
    [title, ...lines.filter(([, v]) => v !== null).map(([label, value]) => `• ${t('me.shareLine', { label, value: value! })}`)].join('\n');

  const p = s.person;
  const tr = s.training;
  const i = s.today.intake;
  const tg = s.today.targets;

  return [
    t('me.shareTitle', { date: formatDay(s.day) }),
    section(t('me.shareSectionPerson'), [
      [t('me.name'), p.name],
      [t('me.age'), p.age !== null ? String(p.age) : null],
      [t('me.height'), p.heightCm ? formatHeight(p.heightCm, units.length) : null],
      [t('me.weight'), p.weightKg ? formatWeight(p.weightKg, units.weight) : null],
      [t('me.targetWeight'), p.targetWeightKg ? formatWeight(p.targetWeightKg, units.weight) : null],
      [t('me.weightChange30d'), p.weightChange30dKg !== null ? formatSignedWeight(p.weightChange30dKg, units.weight) : null],
    ]),
    section(t('me.shareSectionTraining'), [
      [t('me.goal'), goalLabel(tr.goal)],
      [t('me.level'), experienceLabel(tr.experience)],
      [t('me.equipment'), equipmentLabel(tr.equipment)],
      [t('me.plan'), tr.planName],
      [t('me.focus'), focusSummary(tr.focusAreas)],
      [t('me.thisWeek'), t('me.thisWeekValue', { done: tr.workoutsThisWeek, target: tr.daysPerWeek })],
      [t('me.last4Weeks'), t('me.workoutsCount', { count: tr.workoutsLast4Weeks })],
    ]),
    section(t('me.shareSectionToday'), [
      [t('me.calories'), amount(energy(i.calories), tg.calories !== null ? energy(tg.calories) : null, energyUnit(units.energy))],
      [t('me.protein'), amount(i.proteinG, tg.proteinG, g)],
      [t('me.carbs'), amount(i.carbsG, tg.carbsG, g)],
      [t('me.fat'), amount(i.fatG, tg.fatG, g)],
    ]),
  ].join('\n\n');
}
