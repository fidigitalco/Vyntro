/**
 * Picks the starter plan that best fits the profile. The app only suggests —
 * the user decides whether to use it or choose another plan.
 */
import { PLAN_TEMPLATES, type PlanTemplate } from '../data/templates';
import type { Equipment, Experience, Goal } from './models';

export interface RecommendationInput {
  goal: Goal;
  experience: Experience;
  daysPerWeek: number;
  equipment: Equipment;
}

export type ReasonKey = 'days' | 'daysClosest' | 'equipment' | 'level' | 'levelEasier' | 'goal';

export interface PlanRecommendation {
  template: PlanTemplate;
  reasons: { key: ReasonKey; params?: Record<string, number | string> }[];
}

const LEVEL: Record<Experience, number> = { beginner: 0, intermediate: 1, advanced: 2 };

export function scoreTemplate(tpl: PlanTemplate, p: RecommendationInput): number {
  let s = 0;
  // Equipment must be usable: a plan needing a gym is useless at home.
  if (tpl.equipment.includes(p.equipment)) s += 100;
  // Bodyweight plans work anywhere — a fallback when nothing matches.
  else if (tpl.equipment.includes('bodyweight')) s += 60;
  // Same number of days is best; fewer days is safer than more.
  const diff = tpl.daysPerWeek - p.daysPerWeek;
  s -= diff > 0 ? diff * 15 : -diff * 8;
  // Matching level; a plan above the user's level is penalised more.
  const lv = LEVEL[tpl.level] - LEVEL[p.experience];
  s -= lv > 0 ? lv * 20 : -lv * 5;
  // Strength goal leans to fewer, heavier sessions (upper/lower or full body).
  if (p.goal === 'get_stronger' && (tpl.id === 'ul4' || tpl.id.startsWith('fb'))) s += 3;
  return s;
}

export function recommendPlan(p: RecommendationInput, opts: { isPro: boolean }): PlanRecommendation {
  const pool = PLAN_TEMPLATES.filter((t) => opts.isPro || !t.pro);
  const template = [...pool].sort((a, b) => scoreTemplate(b, p) - scoreTemplate(a, p))[0];
  const reasons: PlanRecommendation['reasons'] = [];
  if (template.daysPerWeek === p.daysPerWeek) reasons.push({ key: 'days', params: { count: p.daysPerWeek } });
  else reasons.push({ key: 'daysClosest', params: { count: template.daysPerWeek, wanted: p.daysPerWeek } });
  if (template.equipment.includes(p.equipment)) reasons.push({ key: 'equipment' });
  if (template.level === p.experience) reasons.push({ key: 'level' });
  else if (LEVEL[template.level] < LEVEL[p.experience]) reasons.push({ key: 'levelEasier' });
  reasons.push({ key: 'goal' });
  return { template, reasons };
}
