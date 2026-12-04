import type { Equipment, Experience } from '../domain/models';
import type { en } from '../i18n/en';

export type TemplateId = keyof typeof en.templates.plans;
export type TemplateDayKey = keyof typeof en.templates.days;

export interface TemplateExercise {
  exerciseId: string;
  sets: number;
  repMin: number;
  repMax: number;
  restSeconds: number;
}

export interface TemplateDay {
  /** Key under templates.days in the translations. */
  nameKey: TemplateDayKey;
  exercises: TemplateExercise[];
}

/** Name/description live in translations under templates.plans.<id>. */
export interface PlanTemplate {
  id: TemplateId;
  daysPerWeek: number;
  level: Experience;
  equipment: Equipment[];
  /** Free users get a small set of starter plans; the rest are Pro. */
  pro: boolean;
  days: TemplateDay[];
}

/** Default weekday spread (0 = Monday) so rest days fall between sessions. */
export const DEFAULT_WEEKDAYS: Record<number, number[]> = {
  1: [0],
  2: [0, 3],
  3: [0, 2, 4],
  4: [0, 1, 3, 4],
  5: [0, 1, 2, 4, 5],
  6: [0, 1, 2, 3, 4, 5],
  7: [0, 1, 2, 3, 4, 5, 6],
};

const ex = (exerciseId: string, sets: number, repMin: number, repMax: number, restSeconds = 90): TemplateExercise => ({
  exerciseId,
  sets,
  repMin,
  repMax,
  restSeconds,
});

export const PLAN_TEMPLATES: PlanTemplate[] = [
  {
    id: 'fb2',
    daysPerWeek: 2,
    level: 'beginner',
    equipment: ['full_gym', 'mixed'],
    pro: false,
    days: [
      {
        nameKey: 'fullBodyA',
        exercises: [
          ex('back_squat', 3, 6, 10, 150),
          ex('bench_press', 3, 6, 10, 150),
          ex('lat_pulldown', 3, 8, 12),
          ex('romanian_deadlift', 2, 8, 12, 120),
          ex('lateral_raise', 2, 12, 15, 60),
          ex('plank', 2, 30, 60, 60),
        ],
      },
      {
        nameKey: 'fullBodyB',
        exercises: [
          ex('leg_press', 3, 8, 12, 120),
          ex('overhead_press', 3, 6, 10, 120),
          ex('seated_cable_row', 3, 8, 12),
          ex('lying_leg_curl', 2, 10, 15, 75),
          ex('db_curl', 2, 10, 15, 60),
          ex('triceps_pushdown', 2, 10, 15, 60),
        ],
      },
    ],
  },
  {
    id: 'fb3',
    daysPerWeek: 3,
    level: 'beginner',
    equipment: ['full_gym', 'mixed'],
    pro: false,
    days: [
      {
        nameKey: 'fullBodyA',
        exercises: [
          ex('back_squat', 3, 6, 10, 150),
          ex('bench_press', 3, 6, 10, 150),
          ex('barbell_row', 3, 8, 12, 120),
          ex('lateral_raise', 2, 12, 15, 60),
          ex('plank', 2, 30, 60, 60),
        ],
      },
      {
        nameKey: 'fullBodyB',
        exercises: [
          ex('romanian_deadlift', 3, 8, 12, 120),
          ex('overhead_press', 3, 6, 10, 120),
          ex('lat_pulldown', 3, 8, 12),
          ex('leg_extension', 2, 10, 15, 75),
          ex('db_curl', 2, 10, 15, 60),
        ],
      },
      {
        nameKey: 'fullBodyC',
        exercises: [
          ex('leg_press', 3, 8, 12, 120),
          ex('incline_db_press', 3, 8, 12),
          ex('seated_cable_row', 3, 8, 12),
          ex('lying_leg_curl', 2, 10, 15, 75),
          ex('triceps_pushdown', 2, 10, 15, 60),
        ],
      },
    ],
  },
  {
    id: 'ul4',
    daysPerWeek: 4,
    level: 'intermediate',
    equipment: ['full_gym', 'mixed'],
    pro: false,
    days: [
      {
        nameKey: 'upperA',
        exercises: [
          ex('bench_press', 3, 6, 10, 150),
          ex('barbell_row', 3, 6, 10, 120),
          ex('db_shoulder_press', 2, 8, 12),
          ex('lat_pulldown', 2, 8, 12),
          ex('db_curl', 2, 10, 15, 60),
          ex('triceps_pushdown', 2, 10, 15, 60),
        ],
      },
      {
        nameKey: 'lowerA',
        exercises: [
          ex('back_squat', 3, 6, 10, 180),
          ex('romanian_deadlift', 3, 8, 12, 120),
          ex('leg_extension', 2, 10, 15, 75),
          ex('standing_calf_raise', 3, 10, 15, 60),
          ex('hanging_knee_raise', 2, 10, 15, 60),
        ],
      },
      {
        nameKey: 'upperB',
        exercises: [
          ex('overhead_press', 3, 6, 10, 120),
          ex('pull_up', 3, 6, 10, 120),
          ex('incline_db_press', 3, 8, 12),
          ex('seated_cable_row', 2, 8, 12),
          ex('lateral_raise', 3, 12, 15, 60),
          ex('hammer_curl', 2, 10, 15, 60),
        ],
      },
      {
        nameKey: 'lowerB',
        exercises: [
          ex('deadlift', 3, 4, 8, 180),
          ex('leg_press', 3, 8, 12, 120),
          ex('lying_leg_curl', 3, 10, 15, 75),
          ex('hip_thrust', 2, 8, 12),
          ex('seated_calf_raise', 3, 10, 15, 60),
        ],
      },
    ],
  },
  {
    id: 'bw3',
    daysPerWeek: 3,
    level: 'beginner',
    equipment: ['bodyweight', 'mixed'],
    pro: false,
    days: [
      {
        nameKey: 'bodyweightA',
        exercises: [
          ex('bodyweight_squat', 3, 12, 20, 75),
          ex('push_up', 3, 8, 15, 90),
          ex('inverted_row', 3, 8, 12, 90),
          ex('glute_bridge', 3, 12, 20, 60),
          ex('plank', 2, 30, 60, 60),
        ],
      },
      {
        nameKey: 'bodyweightB',
        exercises: [
          ex('bulgarian_split_squat', 3, 8, 12, 90),
          ex('dip', 3, 6, 12, 120),
          ex('pull_up', 3, 4, 8, 120),
          ex('hanging_knee_raise', 2, 8, 15, 60),
        ],
      },
      {
        nameKey: 'bodyweightC',
        exercises: [
          ex('walking_lunge', 3, 10, 16, 90),
          ex('push_up', 3, 8, 15, 90),
          ex('inverted_row', 3, 8, 12, 90),
          ex('glute_bridge', 2, 12, 20, 60),
          ex('ab_wheel', 2, 6, 12, 60),
        ],
      },
    ],
  },
  {
    id: 'db3',
    daysPerWeek: 3,
    level: 'beginner',
    equipment: ['dumbbells', 'mixed', 'full_gym'],
    pro: true,
    days: [
      {
        nameKey: 'dumbbellA',
        exercises: [
          ex('goblet_squat', 3, 8, 12, 120),
          ex('db_bench_press', 3, 8, 12),
          ex('db_row', 3, 8, 12),
          ex('lateral_raise', 2, 12, 15, 60),
          ex('db_curl', 2, 10, 15, 60),
        ],
      },
      {
        nameKey: 'dumbbellB',
        exercises: [
          ex('db_romanian_deadlift', 3, 8, 12, 120),
          ex('db_shoulder_press', 3, 8, 12),
          ex('db_row', 3, 8, 12),
          ex('bulgarian_split_squat', 2, 8, 12),
          ex('hammer_curl', 2, 10, 15, 60),
        ],
      },
      {
        nameKey: 'dumbbellC',
        exercises: [
          ex('walking_lunge', 3, 10, 16, 90),
          ex('incline_db_press', 3, 8, 12),
          ex('db_row', 3, 8, 12),
          ex('glute_bridge', 2, 12, 20, 60),
          ex('plank', 2, 30, 60, 60),
        ],
      },
    ],
  },
  {
    id: 'ppl3',
    daysPerWeek: 3,
    level: 'intermediate',
    equipment: ['full_gym', 'mixed'],
    pro: true,
    days: [
      {
        nameKey: 'push',
        exercises: [
          ex('bench_press', 4, 6, 10, 150),
          ex('overhead_press', 3, 6, 10, 120),
          ex('incline_db_press', 3, 8, 12),
          ex('lateral_raise', 3, 12, 15, 60),
          ex('triceps_pushdown', 3, 10, 15, 60),
        ],
      },
      {
        nameKey: 'pull',
        exercises: [
          ex('deadlift', 3, 4, 8, 180),
          ex('pull_up', 3, 6, 10, 120),
          ex('seated_cable_row', 3, 8, 12),
          ex('face_pull', 3, 12, 15, 60),
          ex('barbell_curl', 3, 8, 12, 60),
        ],
      },
      {
        nameKey: 'legs',
        exercises: [
          ex('back_squat', 4, 6, 10, 180),
          ex('romanian_deadlift', 3, 8, 12, 120),
          ex('leg_press', 3, 10, 15, 120),
          ex('lying_leg_curl', 3, 10, 15, 75),
          ex('standing_calf_raise', 3, 10, 15, 60),
        ],
      },
    ],
  },
  {
    id: 'pplul5',
    daysPerWeek: 5,
    level: 'intermediate',
    equipment: ['full_gym', 'mixed'],
    pro: true,
    days: [
      {
        nameKey: 'push',
        exercises: [
          ex('bench_press', 3, 6, 10, 150),
          ex('db_shoulder_press', 3, 8, 12),
          ex('cable_fly', 2, 10, 15, 60),
          ex('lateral_raise', 3, 12, 15, 60),
          ex('overhead_triceps_ext', 2, 10, 15, 60),
        ],
      },
      {
        nameKey: 'pull',
        exercises: [
          ex('barbell_row', 3, 6, 10, 120),
          ex('lat_pulldown', 3, 8, 12),
          ex('face_pull', 2, 12, 15, 60),
          ex('db_curl', 3, 10, 15, 60),
        ],
      },
      {
        nameKey: 'legs',
        exercises: [
          ex('back_squat', 3, 6, 10, 180),
          ex('romanian_deadlift', 3, 8, 12, 120),
          ex('leg_extension', 2, 10, 15, 75),
          ex('standing_calf_raise', 3, 10, 15, 60),
        ],
      },
      {
        nameKey: 'upper',
        exercises: [
          ex('incline_bench_press', 3, 6, 10, 150),
          ex('chest_supported_row', 3, 8, 12),
          ex('cable_lateral_raise', 2, 12, 15, 60),
          ex('hammer_curl', 2, 10, 15, 60),
          ex('triceps_pushdown', 2, 10, 15, 60),
        ],
      },
      {
        nameKey: 'lower',
        exercises: [
          ex('leg_press', 3, 8, 12, 120),
          ex('hip_thrust', 3, 8, 12),
          ex('seated_leg_curl', 3, 10, 15, 75),
          ex('seated_calf_raise', 2, 10, 15, 60),
          ex('cable_crunch', 2, 10, 15, 60),
        ],
      },
    ],
  },
];
