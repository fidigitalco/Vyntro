import { MAIN_MUSCLE_GROUPS, type MainMuscleGroup, type MuscleGroup } from './models';

/**
 * Weekly hard-set counting per muscle group.
 *
 * Assumptions (shown to the user):
 *  - A "hard set" is a completed, non-warm-up working set.
 *  - Only the exercise's *primary* muscle gets full credit by default.
 *    Secondary muscles get `secondaryFactor` credit (default 0, i.e. not
 *    counted) to avoid double-counting.
 *  - Ranges are configurable guidance, not universal optimal targets.
 */

export interface VolumeSetInput {
  exerciseId: string;
  exerciseName: string;
  primaryMuscle: MuscleGroup;
  secondaryMuscles: MuscleGroup[];
  /** Session identifier — used to compute per-muscle frequency. */
  workoutId: string;
  completed: boolean;
  isWarmup: boolean;
}

export interface VolumeContribution {
  exerciseId: string;
  exerciseName: string;
  sets: number;
  role: 'primary' | 'secondary';
}

export type VolumeLevel = 'none' | 'low' | 'moderate' | 'high';

export interface MuscleVolume {
  muscle: MainMuscleGroup;
  sets: number;
  /** Number of distinct sessions that trained this muscle directly. */
  frequency: number;
  level: VolumeLevel;
  contributions: VolumeContribution[];
}

export interface VolumeGuidance {
  /** Fewer sets than this = "low". */
  lowBelow: number;
  /** More sets than this = "high". */
  highAbove: number;
}

export const DEFAULT_VOLUME_GUIDANCE: VolumeGuidance = { lowBelow: 8, highAbove: 20 };

export function classifyVolume(sets: number, g: VolumeGuidance = DEFAULT_VOLUME_GUIDANCE): VolumeLevel {
  if (sets <= 0) return 'none';
  if (sets < g.lowBelow) return 'low';
  if (sets > g.highAbove) return 'high';
  return 'moderate';
}

export function weeklyVolume(
  sets: VolumeSetInput[],
  opts: { secondaryFactor?: number; guidance?: VolumeGuidance } = {},
): MuscleVolume[] {
  const secondaryFactor = opts.secondaryFactor ?? 0;
  const guidance = opts.guidance ?? DEFAULT_VOLUME_GUIDANCE;

  const acc = new Map<MuscleGroup, { sets: number; sessions: Set<string>; contrib: Map<string, VolumeContribution> }>();
  // Only the main groups are tracked; sets for the small ones (forearms, neck…) are not counted.
  for (const m of MAIN_MUSCLE_GROUPS) acc.set(m, { sets: 0, sessions: new Set(), contrib: new Map() });

  const credit = (muscle: MuscleGroup, s: VolumeSetInput, amount: number, role: 'primary' | 'secondary') => {
    const a = acc.get(muscle);
    if (!a) return;
    a.sets += amount;
    if (role === 'primary') a.sessions.add(s.workoutId);
    const key = `${s.exerciseId}:${role}`;
    const c = a.contrib.get(key) ?? { exerciseId: s.exerciseId, exerciseName: s.exerciseName, sets: 0, role };
    c.sets += amount;
    a.contrib.set(key, c);
  };

  for (const s of sets) {
    if (!s.completed || s.isWarmup) continue;
    credit(s.primaryMuscle, s, 1, 'primary');
    if (secondaryFactor > 0) {
      for (const m of s.secondaryMuscles) if (m !== s.primaryMuscle) credit(m, s, secondaryFactor, 'secondary');
    }
  }

  return MAIN_MUSCLE_GROUPS.map((muscle) => {
    const a = acc.get(muscle)!;
    const total = Math.round(a.sets * 10) / 10;
    return {
      muscle,
      sets: total,
      frequency: a.sessions.size,
      level: classifyVolume(total, guidance),
      contributions: [...a.contrib.values()].sort((x, y) => y.sets - x.sets),
    };
  });
}
