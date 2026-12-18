import type { Exercise, ExerciseEquipment, ExerciseLoadType, Mechanic, MuscleGroup } from '../domain/models';
import { EXERCISE_TEXT_EN_MORE } from '../i18n/exercises/more/en';

/**
 * The extended library: gym variations and home exercises, grouped like the exercise
 * list (by muscle). English texts live in i18n/exercises/more/en.ts, translations next to it.
 */
type Seed = Omit<Exercise, 'isCustom' | 'imageRef'>;
type Meta = [id: string, primary: MuscleGroup, secondary: MuscleGroup[], equipment: ExerciseEquipment, load: ExerciseLoadType, mechanic: Mechanic, incrementKg: number];

const C = 'compound' as const;
const I = 'isolation' as const;
const W = 'weighted' as const;
const B = 'bodyweight' as const;
const T = 'timed' as const;

const META: Meta[] = [
  // ---------- Chest ----------
  ['decline_bench_press', 'chest', ['triceps', 'shoulders'], 'barbell', W, C, 2.5],
  ['decline_db_press', 'chest', ['triceps', 'shoulders'], 'dumbbell', W, C, 2],
  ['db_fly', 'chest', ['shoulders'], 'dumbbell', W, I, 2],
  ['incline_db_fly', 'chest', ['shoulders'], 'dumbbell', W, I, 2],
  ['high_low_cable_fly', 'chest', ['shoulders'], 'cable', W, I, 2.5],
  ['low_high_cable_fly', 'chest', ['shoulders'], 'cable', W, I, 2.5],
  ['pec_deck', 'chest', ['shoulders'], 'machine', W, I, 2.5],
  ['incline_machine_press', 'chest', ['shoulders', 'triceps'], 'machine', W, C, 2.5],
  ['smith_bench_press', 'chest', ['triceps', 'shoulders'], 'smith', W, C, 2.5],
  ['wide_push_up', 'chest', ['triceps', 'shoulders'], 'bodyweight', B, C, 2.5],
  ['incline_push_up', 'chest', ['triceps', 'shoulders'], 'bodyweight', B, C, 2.5],
  ['decline_push_up', 'chest', ['shoulders', 'triceps'], 'bodyweight', B, C, 2.5],
  ['knee_push_up', 'chest', ['triceps', 'shoulders'], 'bodyweight', B, C, 2.5],
  ['wall_push_up', 'chest', ['triceps', 'shoulders'], 'bodyweight', B, C, 2.5],
  ['archer_push_up', 'chest', ['triceps', 'shoulders', 'core'], 'bodyweight', B, C, 2.5],
  ['diamond_push_up', 'triceps', ['chest', 'shoulders'], 'bodyweight', B, C, 2.5],

  // ---------- Back: lats ----------
  ['chin_up', 'back', ['biceps'], 'pullup_bar', B, C, 2.5],
  ['wide_pull_up', 'back', ['biceps', 'shoulders'], 'pullup_bar', B, C, 2.5],
  ['close_grip_pulldown', 'back', ['biceps'], 'cable', W, C, 2.5],
  ['neutral_grip_pulldown', 'back', ['biceps'], 'cable', W, C, 2.5],
  ['single_arm_pulldown', 'back', ['biceps'], 'cable', W, C, 2.5],
  ['straight_arm_pulldown', 'back', ['triceps'], 'cable', W, I, 2.5],
  ['db_pullover', 'back', ['chest', 'triceps'], 'dumbbell', W, I, 2],
  ['machine_pullover', 'back', ['chest'], 'machine', W, I, 2.5],
  // ---------- Back: middle ----------
  ['pendlay_row', 'back', ['biceps', 'shoulders'], 'barbell', W, C, 2.5],
  ['t_bar_row', 'back', ['biceps', 'shoulders'], 'barbell', W, C, 2.5],
  ['machine_row', 'back', ['biceps'], 'machine', W, C, 2.5],
  ['meadows_row', 'back', ['biceps', 'shoulders'], 'barbell', W, C, 2.5],
  ['trx_row', 'back', ['biceps', 'shoulders'], 'trx', B, C, 2.5],
  ['band_row', 'back', ['biceps'], 'band', B, C, 2.5],
  // ---------- Back: traps and upper back ----------
  ['db_shrug', 'back', ['forearms'], 'dumbbell', W, I, 2],
  ['barbell_shrug', 'back', ['forearms'], 'barbell', W, I, 2.5],
  ['cable_shrug', 'back', ['forearms'], 'cable', W, I, 2.5],
  ['prone_y_raise', 'back', ['shoulders'], 'bodyweight', B, I, 1],
  ['prone_t_raise', 'back', ['shoulders'], 'bodyweight', B, I, 1],
  ['prone_w_raise', 'back', ['shoulders'], 'bodyweight', B, I, 1],
  ['reverse_snow_angel', 'back', ['shoulders'], 'bodyweight', B, I, 1],
  ['farmers_carry', 'forearms', ['back', 'core'], 'dumbbell', T, C, 2],
  // ---------- Back: lower back ----------
  ['rack_pull', 'back', ['glutes', 'hamstrings', 'forearms'], 'barbell', W, C, 2.5],
  ['back_extension', 'back', ['glutes', 'hamstrings'], 'machine', B, C, 2.5],
  ['good_morning', 'hamstrings', ['back', 'glutes'], 'barbell', W, C, 2.5],
  ['superman', 'back', ['glutes'], 'bodyweight', B, I, 1],
  ['reverse_hyper', 'glutes', ['back', 'hamstrings'], 'machine', W, C, 2.5],

  // ---------- Shoulders ----------
  ['arnold_press', 'shoulders', ['triceps'], 'dumbbell', W, C, 2],
  ['front_raise', 'shoulders', [], 'dumbbell', W, I, 1],
  ['cable_front_raise', 'shoulders', [], 'cable', W, I, 1.25],
  ['machine_shoulder_press', 'shoulders', ['triceps'], 'machine', W, C, 2.5],
  ['landmine_press', 'shoulders', ['chest', 'triceps'], 'barbell', W, C, 2.5],
  ['leaning_cable_lateral', 'shoulders', [], 'cable', W, I, 1.25],
  ['machine_lateral_raise', 'shoulders', [], 'machine', W, I, 2.5],
  ['upright_row', 'shoulders', ['back', 'biceps'], 'barbell', W, C, 2.5],
  ['lu_raise', 'shoulders', [], 'dumbbell', W, I, 1],
  ['bent_over_reverse_fly', 'shoulders', ['back'], 'dumbbell', W, I, 1],
  ['cable_rear_delt_fly', 'shoulders', ['back'], 'cable', W, I, 1.25],
  ['rear_delt_row', 'shoulders', ['back', 'biceps'], 'dumbbell', W, C, 2],
  ['pike_push_up', 'shoulders', ['triceps', 'chest'], 'bodyweight', B, C, 2.5],
  // ---------- Shoulders: rotator cuff ----------
  ['external_rotation', 'shoulders', [], 'band', B, I, 1],
  ['internal_rotation', 'shoulders', [], 'band', B, I, 1],
  ['cable_external_rotation', 'shoulders', [], 'cable', W, I, 1.25],
  ['side_lying_external_rotation', 'shoulders', [], 'dumbbell', W, I, 1],
  ['band_pull_apart', 'shoulders', ['back'], 'band', B, I, 1],
  ['cuban_rotation', 'shoulders', ['back'], 'dumbbell', W, I, 1],

  // ---------- Biceps ----------
  ['ez_bar_curl', 'biceps', ['forearms'], 'barbell', W, I, 2.5],
  ['alternating_db_curl', 'biceps', ['forearms'], 'dumbbell', W, I, 2],
  ['cross_body_hammer_curl', 'biceps', ['forearms'], 'dumbbell', W, I, 2],
  ['incline_db_curl', 'biceps', [], 'dumbbell', W, I, 2],
  ['preacher_curl', 'biceps', [], 'barbell', W, I, 2.5],
  ['concentration_curl', 'biceps', [], 'dumbbell', W, I, 1],
  ['bayesian_curl', 'biceps', [], 'cable', W, I, 1.25],
  ['spider_curl', 'biceps', [], 'dumbbell', W, I, 1],
  ['machine_curl', 'biceps', [], 'machine', W, I, 2.5],
  ['zottman_curl', 'biceps', ['forearms'], 'dumbbell', W, I, 1],
  ['band_curl', 'biceps', ['forearms'], 'band', B, I, 1],

  // ---------- Triceps ----------
  ['rope_pushdown', 'triceps', [], 'cable', W, I, 2.5],
  ['straight_bar_pushdown', 'triceps', [], 'cable', W, I, 2.5],
  ['reverse_grip_pushdown', 'triceps', ['forearms'], 'cable', W, I, 2.5],
  ['single_arm_cable_ext', 'triceps', [], 'cable', W, I, 1.25],
  ['lying_triceps_ext', 'triceps', [], 'dumbbell', W, I, 1],
  ['db_overhead_ext', 'triceps', [], 'dumbbell', W, I, 2],
  ['triceps_kickback', 'triceps', [], 'dumbbell', W, I, 1],
  ['bench_dip', 'triceps', ['chest', 'shoulders'], 'bodyweight', B, C, 2.5],
  ['band_triceps_ext', 'triceps', [], 'band', B, I, 1],

  // ---------- Forearms ----------
  ['wrist_curl', 'forearms', [], 'dumbbell', W, I, 1],
  ['reverse_wrist_curl', 'forearms', [], 'dumbbell', W, I, 1],
  ['reverse_curl', 'forearms', ['biceps'], 'barbell', W, I, 2.5],
  ['plate_pinch', 'forearms', [], 'other', T, I, 1.25],
  ['dead_hang', 'forearms', ['back', 'shoulders'], 'pullup_bar', T, I, 2.5],
  ['wrist_roller', 'forearms', ['shoulders'], 'other', W, I, 1.25],
  ['finger_curl', 'forearms', [], 'barbell', W, I, 2.5],
  ['grip_squeeze', 'forearms', [], 'other', B, I, 1],

  // ---------- Core: front ----------
  ['crunch', 'core', [], 'bodyweight', B, I, 1],
  ['decline_crunch', 'core', [], 'bodyweight', B, I, 1],
  ['reverse_crunch', 'core', [], 'bodyweight', B, I, 1],
  ['hanging_leg_raise', 'core', ['forearms'], 'pullup_bar', B, I, 1],
  ['captains_chair_raise', 'core', [], 'machine', B, I, 1],
  ['lying_leg_raise', 'core', [], 'bodyweight', B, I, 1],
  ['v_up', 'core', [], 'bodyweight', B, I, 1],
  ['sit_up', 'core', [], 'bodyweight', B, I, 1],
  ['machine_crunch', 'core', [], 'machine', W, I, 2.5],
  ['flutter_kick', 'core', [], 'bodyweight', T, I, 1],
  ['scissor_kick', 'core', [], 'bodyweight', T, I, 1],
  // ---------- Core: obliques ----------
  ['russian_twist', 'core', [], 'bodyweight', B, I, 1],
  ['bicycle_crunch', 'core', [], 'bodyweight', B, I, 1],
  ['side_plank', 'core', ['abductors'], 'bodyweight', T, I, 2.5],
  ['cable_woodchopper', 'core', ['shoulders'], 'cable', W, C, 2.5],
  ['low_high_woodchopper', 'core', ['shoulders'], 'cable', W, C, 2.5],
  ['side_bend', 'core', [], 'dumbbell', W, I, 2],
  ['heel_touch', 'core', [], 'bodyweight', B, I, 1],
  // ---------- Core: deep core and stability ----------
  ['dead_bug', 'core', [], 'bodyweight', B, I, 1],
  ['bird_dog', 'core', ['back', 'glutes'], 'bodyweight', B, I, 1],
  ['hollow_hold', 'core', [], 'bodyweight', T, I, 1],
  ['stomach_vacuum', 'core', [], 'bodyweight', T, I, 1],
  ['bear_hold', 'core', ['shoulders', 'quads'], 'bodyweight', T, C, 1],
  ['pallof_press', 'core', [], 'cable', W, I, 1.25],
  ['ball_rollout', 'core', ['shoulders'], 'ball', B, C, 1],
  ['plank_shoulder_tap', 'core', ['shoulders'], 'bodyweight', B, C, 1],
  ['mountain_climber', 'core', ['shoulders', 'quads'], 'bodyweight', T, C, 1],
  ['suitcase_carry', 'core', ['forearms'], 'dumbbell', T, C, 2],

  // ---------- Glutes ----------
  ['smith_hip_thrust', 'glutes', ['hamstrings'], 'smith', W, C, 2.5],
  ['db_hip_thrust', 'glutes', ['hamstrings'], 'dumbbell', W, C, 2],
  ['single_leg_glute_bridge', 'glutes', ['hamstrings'], 'bodyweight', B, I, 2.5],
  ['sumo_deadlift', 'glutes', ['quads', 'hamstrings', 'adductors', 'back'], 'barbell', W, C, 2.5],
  ['machine_glute_kickback', 'glutes', [], 'machine', W, I, 2.5],
  ['donkey_kick', 'glutes', [], 'bodyweight', B, I, 1],
  ['standing_kickback', 'glutes', [], 'bodyweight', B, I, 1],
  ['frog_pump', 'glutes', ['adductors'], 'bodyweight', B, I, 1],
  ['reverse_lunge', 'glutes', ['quads', 'hamstrings'], 'bodyweight', B, C, 2],
  ['step_up', 'glutes', ['quads'], 'bodyweight', B, C, 2],
  ['lateral_step_up', 'glutes', ['quads', 'abductors'], 'bodyweight', B, C, 2],
  ['curtsy_lunge', 'glutes', ['quads', 'adductors'], 'bodyweight', B, C, 2],
  ['clamshell', 'glutes', ['abductors'], 'band', B, I, 1],
  ['fire_hydrant', 'glutes', ['abductors'], 'bodyweight', B, I, 1],
  ['banded_lateral_walk', 'glutes', ['abductors'], 'band', B, I, 1],
  ['monster_walk', 'glutes', ['abductors'], 'band', B, I, 1],

  // ---------- Quads ----------
  ['smith_squat', 'quads', ['glutes'], 'smith', W, C, 2.5],
  ['narrow_leg_press', 'quads', ['glutes'], 'machine', W, C, 5],
  ['forward_lunge', 'quads', ['glutes', 'hamstrings'], 'bodyweight', B, C, 2],
  ['sissy_squat', 'quads', [], 'bodyweight', B, I, 2.5],
  ['wall_sit', 'quads', ['glutes'], 'bodyweight', T, I, 2.5],
  ['spanish_squat', 'quads', [], 'band', B, C, 1],
  ['jump_squat', 'quads', ['glutes', 'calves'], 'bodyweight', B, C, 2.5],
  ['chair_squat', 'quads', ['glutes'], 'bodyweight', B, C, 2.5],
  ['burpee', 'quads', ['chest', 'shoulders', 'core'], 'bodyweight', B, C, 1],

  // ---------- Hamstrings ----------
  ['stiff_leg_deadlift', 'hamstrings', ['glutes', 'back'], 'barbell', W, C, 2.5],
  ['standing_leg_curl', 'hamstrings', [], 'machine', W, I, 2.5],
  ['nordic_curl', 'hamstrings', [], 'bodyweight', B, I, 2.5],
  ['glute_ham_raise', 'hamstrings', ['glutes', 'calves'], 'machine', B, C, 2.5],
  ['single_leg_rdl', 'hamstrings', ['glutes', 'core'], 'dumbbell', W, C, 2],
  ['cable_pull_through', 'hamstrings', ['glutes'], 'cable', W, C, 2.5],
  ['ball_hamstring_curl', 'hamstrings', ['glutes'], 'ball', B, I, 1],
  ['slider_hamstring_curl', 'hamstrings', ['glutes'], 'other', B, I, 1],
  ['inchworm', 'hamstrings', ['core', 'shoulders'], 'bodyweight', B, C, 1],

  // ---------- Inner thighs (adductors) ----------
  ['hip_adduction', 'adductors', [], 'machine', W, I, 2.5],
  ['cable_adduction', 'adductors', [], 'cable', W, I, 1.25],
  ['side_lying_adduction', 'adductors', [], 'bodyweight', B, I, 1],
  ['copenhagen_plank', 'adductors', ['core'], 'bodyweight', T, I, 1],
  ['sumo_squat', 'adductors', ['glutes', 'quads'], 'bodyweight', B, C, 2],
  ['cossack_squat', 'adductors', ['quads', 'glutes'], 'bodyweight', B, C, 2],
  ['lateral_lunge', 'adductors', ['quads', 'glutes'], 'bodyweight', B, C, 2],
  ['band_adduction', 'adductors', [], 'band', B, I, 1],

  // ---------- Outer hips (abductors) ----------
  ['cable_abduction', 'abductors', ['glutes'], 'cable', W, I, 1.25],
  ['side_lying_leg_raise', 'abductors', ['glutes'], 'bodyweight', B, I, 1],
  ['side_plank_abduction', 'abductors', ['core', 'glutes'], 'bodyweight', B, I, 1],
  ['band_abduction', 'abductors', ['glutes'], 'band', B, I, 1],

  // ---------- Calves ----------
  ['leg_press_calf_raise', 'calves', [], 'machine', W, I, 5],
  ['smith_calf_raise', 'calves', [], 'smith', W, I, 2.5],
  ['single_leg_calf_raise', 'calves', [], 'bodyweight', B, I, 2],
  ['donkey_calf_raise', 'calves', [], 'machine', W, I, 5],
  ['bodyweight_calf_raise', 'calves', [], 'bodyweight', B, I, 2],
  ['tibialis_raise', 'calves', [], 'bodyweight', B, I, 1],
  ['farmers_walk_toes', 'calves', ['forearms'], 'dumbbell', T, I, 2],

  // ---------- Neck (gentle, no heavy loading) ----------
  ['neck_flexion', 'neck', [], 'bodyweight', B, I, 1],
  ['neck_extension', 'neck', [], 'bodyweight', B, I, 1],
  ['lateral_neck_flexion', 'neck', [], 'bodyweight', B, I, 1],
  ['neck_isometric', 'neck', [], 'bodyweight', T, I, 1],
  ['neck_rotation', 'neck', [], 'bodyweight', B, I, 1],
  ['chin_tuck', 'neck', [], 'bodyweight', B, I, 1],

  // ---------- Full body and conditioning (home) ----------
  ['jumping_jack', 'calves', ['shoulders', 'quads'], 'bodyweight', T, C, 1],
  ['high_knees', 'quads', ['core', 'calves'], 'bodyweight', T, C, 1],
  ['bear_crawl', 'core', ['shoulders', 'quads'], 'bodyweight', T, C, 1],
];

export const EXERCISE_SEED_MORE: Seed[] = META.map(([id, primaryMuscle, secondaryMuscles, equipment, loadType, mechanic, weightIncrementKg]) => {
  const text = EXERCISE_TEXT_EN_MORE[id];
  if (!text) throw new Error(`Missing English text for exercise ${id}`);
  return { id, primaryMuscle, secondaryMuscles, equipment, loadType, mechanic, weightIncrementKg, ...text };
});
