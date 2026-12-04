import { AppError, translate } from '../i18n';
import type { Db } from '../db/types';
import { FOCUS_AREAS, GOAL_PACES, LIMITATIONS, type FocusArea, type Limitation, type Profile } from '../domain/models';
import { nowIso } from '../lib/dates';

interface ProfileRow {
  display_name: string | null;
  goal: Profile['goal'];
  experience: Profile['experience'];
  days_per_week: number;
  equipment: Profile['equipment'];
  unit_system: Profile['unitSystem'];
  birth_year: number | null;
  height_cm: number | null;
  sex: Profile['sex'];
  target_weight_kg: number | null;
  focus_areas: string;
  limitations: string;
  session_minutes: number | null;
  goal_pace: string;
  calorie_target: number | null;
  protein_target_g: number | null;
  carbs_target_g: number | null;
  fat_target_g: number | null;
  progression_enabled: number;
  onboarding_completed_at: string | null;
  created_at: string;
  updated_at: string;
}

function parseFocus(json: string): FocusArea[] {
  try {
    const v = JSON.parse(json);
    return Array.isArray(v) ? v.filter((x): x is FocusArea => (FOCUS_AREAS as readonly string[]).includes(x)) : [];
  } catch {
    return [];
  }
}

function parseLimitations(json: string): Limitation[] {
  try {
    const v = JSON.parse(json);
    return Array.isArray(v) ? v.filter((x): x is Limitation => (LIMITATIONS as readonly string[]).includes(x)) : [];
  } catch {
    return [];
  }
}

function fromRow(r: ProfileRow): Profile {
  return {
    name: r.display_name,
    goal: r.goal,
    experience: r.experience,
    daysPerWeek: r.days_per_week,
    equipment: r.equipment,
    unitSystem: r.unit_system,
    birthYear: r.birth_year,
    heightCm: r.height_cm,
    sex: r.sex,
    targetWeightKg: r.target_weight_kg,
    focusAreas: parseFocus(r.focus_areas),
    limitations: parseLimitations(r.limitations),
    sessionMinutes: r.session_minutes,
    goalPace: (GOAL_PACES as readonly string[]).includes(r.goal_pace) ? (r.goal_pace as Profile['goalPace']) : 'moderate',
    calorieTarget: r.calorie_target,
    proteinTargetG: r.protein_target_g,
    carbsTargetG: r.carbs_target_g,
    fatTargetG: r.fat_target_g,
    progressionEnabled: r.progression_enabled === 1,
    onboardingCompletedAt: r.onboarding_completed_at,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  };
}

type Kept = 'name' | 'limitations' | 'sessionMinutes' | 'goalPace';
/** `name`, `limitations`, `sessionMinutes` and `goalPace` may be omitted to keep the stored values. */
export type ProfileInput = Omit<Profile, 'createdAt' | 'updatedAt' | Kept> & Partial<Pick<Profile, Kept>>;

export const MAX_NAME_LENGTH = 40;
const cleanName = (n: string | null) => {
  const v = n?.trim().replace(/\s+/g, ' ') ?? '';
  return v ? v.slice(0, MAX_NAME_LENGTH) : null;
};

export function validateProfile(p: ProfileInput): AppError[] {
  const errors: AppError[] = [];
  if (!Number.isInteger(p.daysPerWeek) || p.daysPerWeek < 1 || p.daysPerWeek > 7) errors.push(new AppError('errors.daysPerWeek'));
  const year = new Date().getFullYear();
  if (p.birthYear !== null && (p.birthYear < year - 100 || p.birthYear > year - 13)) errors.push(new AppError('errors.ageRange'));
  if (p.heightCm !== null && (p.heightCm < 100 || p.heightCm > 250)) errors.push(new AppError('errors.heightRange'));
  if (p.sessionMinutes != null && (p.sessionMinutes < 15 || p.sessionMinutes > 240)) errors.push(new AppError('errors.sessionMinutes'));
  if (p.targetWeightKg !== null && (p.targetWeightKg < 30 || p.targetWeightKg > 300)) errors.push(new AppError('errors.targetWeightRange'));
  for (const [label, v, max] of [
    ['calories', p.calorieTarget, 10000],
    ['protein', p.proteinTargetG, 500],
    ['carbs', p.carbsTargetG, 1500],
    ['fat', p.fatTargetG, 500],
  ] as const) {
    if (v !== null && (v < 0 || v > max)) errors.push(new AppError('errors.targetRange', { label: translate(`errors.targetLabels.${label}`) }));
  }
  return errors;
}

export const profileRepository = {
  async get(db: Db): Promise<Profile | null> {
    const row = await db.getFirstAsync<ProfileRow>('SELECT * FROM profile WHERE id = 1', []);
    return row ? fromRow(row) : null;
  },

  /** Insert or fully replace the single local profile. */
  async save(db: Db, p: ProfileInput): Promise<Profile> {
    const errors = validateProfile(p);
    if (errors.length) throw errors[0];
    const now = nowIso();
    const current = await this.get(db);
    const name = p.name === undefined ? (current?.name ?? null) : cleanName(p.name);
    const limitations = p.limitations ?? current?.limitations ?? [];
    const sessionMinutes = p.sessionMinutes === undefined ? (current?.sessionMinutes ?? null) : p.sessionMinutes;
    const goalPace = p.goalPace ?? current?.goalPace ?? 'moderate';
    await db.runAsync(
      `INSERT INTO profile (
        id, display_name, goal, experience, days_per_week, equipment, unit_system, birth_year, height_cm, sex,
        target_weight_kg, focus_areas, calorie_target, protein_target_g, carbs_target_g, fat_target_g,
        progression_enabled, onboarding_completed_at, limitations, session_minutes, goal_pace, created_at, updated_at
      ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        display_name = excluded.display_name, goal = excluded.goal, experience = excluded.experience, days_per_week = excluded.days_per_week,
        equipment = excluded.equipment, unit_system = excluded.unit_system, birth_year = excluded.birth_year,
        height_cm = excluded.height_cm, sex = excluded.sex, target_weight_kg = excluded.target_weight_kg,
        focus_areas = excluded.focus_areas, calorie_target = excluded.calorie_target,
        protein_target_g = excluded.protein_target_g, carbs_target_g = excluded.carbs_target_g,
        fat_target_g = excluded.fat_target_g, progression_enabled = excluded.progression_enabled,
        onboarding_completed_at = excluded.onboarding_completed_at, limitations = excluded.limitations,
        session_minutes = excluded.session_minutes, goal_pace = excluded.goal_pace, updated_at = excluded.updated_at`,
      [
        name,
        p.goal,
        p.experience,
        p.daysPerWeek,
        p.equipment,
        p.unitSystem,
        p.birthYear,
        p.heightCm,
        p.sex,
        p.targetWeightKg,
        JSON.stringify(p.focusAreas),
        p.calorieTarget,
        p.proteinTargetG,
        p.carbsTargetG,
        p.fatTargetG,
        p.progressionEnabled ? 1 : 0,
        p.onboardingCompletedAt,
        JSON.stringify(limitations),
        sessionMinutes,
        goalPace,
        now,
        now,
      ],
    );
    return (await this.get(db))!;
  },

  async update(db: Db, patch: Partial<ProfileInput>): Promise<Profile> {
    const current = await this.get(db);
    if (!current) throw new AppError('errors.noProfile');
    const { createdAt: _c, updatedAt: _u, ...rest } = current;
    return this.save(db, { ...rest, ...patch });
  },
};
