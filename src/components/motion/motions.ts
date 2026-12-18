import type { Exercise, MuscleGroup } from '../../domain/models';
import { GROUND, type Motion, type Pose, type Prop } from './rig';

/**
 * Start (a) and end (b) poses for every built-in exercise. The figure is drawn in a
 * 200 × 200 box, facing right; see rig.ts for how angles work.
 */

const ANKLE_Y = GROUND - 7;
const stand = (x = 95, extra: Partial<Pose> = {}): Pose => ({ torso: 180, ua: 0, fa: 0, th: 0, sh: 0, at: ['ankle', x, ANKLE_Y], ...extra });

// ---------- Equipment ----------
const rect = (x: number, y: number, w: number, h: number, tone: 'bench' | 'frame' | 'pad' = 'bench'): Prop => ({
  kind: 'shape',
  points: [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
  ],
  tone,
});
const post = (x: number, top: number): Prop => ({ kind: 'rod', from: [x, top], to: [x, GROUND], width: 4 });
const flatBench = (x1: number, x2: number, top: number): Prop[] => [rect(x1, top, x2 - x1, 7), post(x1 + 12, top + 7), post(x2 - 12, top + 7)];
const seat = (x1: number, x2: number, top: number, back?: { x: number; top: number }): Prop[] => [
  rect(x1, top, x2 - x1, 7),
  post((x1 + x2) / 2, top + 7),
  ...(back ? [rect(back.x, back.top, 8, top - back.top + 2)] : []),
];
const pullUpBar = (y: number): Prop[] => [
  { kind: 'rod', from: [55, y], to: [150, y], width: 5 },
  post(150, y),
];

// ---------- Movements ----------
const lyingPress = (held: Prop['kind'], tucked = false): Motion => ({
  view: 'side',
  a: { torso: -90, ua: 176, fa: 180, th: 60, sh: 0, at: ['hip', 128, 112] },
  b: { torso: -90, ua: tucked ? 28 : 42, fa: tucked ? 174 : 168, th: 60, sh: 0, at: ['hip', 128, 112] },
  props: [...flatBench(42, 142, 125), { kind: held as 'barbell' }],
});

const inclinePress = (held: 'barbell' | 'dumbbell'): Motion => ({
  view: 'side',
  a: { torso: -122, ua: 178, fa: 180, th: 80, sh: 0, at: ['hip', 128, 130] },
  b: { torso: -122, ua: 38, fa: 160, th: 80, sh: 0, at: ['hip', 128, 130] },
  props: [
    { kind: 'shape', points: [[58, 110], [128, 148], [125, 155], [55, 117]], tone: 'bench' },
    rect(112, 142, 40, 7),
    post(124, 149),
    { kind: held },
  ],
});

const MACHINE_PRESS: Motion = {
  view: 'side',
  a: { torso: 186, ua: -40, fa: 88, th: 90, sh: 0, at: ['hip', 82, 130] },
  b: { torso: 186, ua: 88, fa: 90, th: 90, sh: 0, at: ['hip', 82, 130] },
  props: [...seat(62, 108, 143, { x: 58, top: 72 }), { kind: 'handle' }],
};

const CABLE_FLY: Motion = {
  view: 'front',
  a: { torso: 180, ua: 100, fa: 108, th: 6, sh: 0, at: ['hip', 100, 92] },
  b: { torso: 180, ua: 38, fa: -50, th: 6, sh: 0, at: ['hip', 100, 92] },
  props: [{ kind: 'cable', from: [188, 40] }, post(188, 30), post(12, 30)],
};

const PUSH_UP: Motion = {
  view: 'side',
  a: { torso: 115, ua: 0, fa: 0, th: -65, sh: -65, foot: 0, at: ['wrist', 160, 179] },
  b: { torso: 107, ua: -45, fa: 30, th: -73, sh: -73, foot: 0, at: ['wrist', 160, 179] },
};

const DIP: Motion = {
  view: 'side',
  a: { torso: 172, ua: 4, fa: 0, th: 10, sh: -80, at: ['wrist', 104, 108] },
  b: { torso: 162, ua: -118, fa: 12, th: 70, sh: -60, at: ['wrist', 104, 108] },
  props: [{ kind: 'rod', from: [70, 111], to: [140, 111], width: 5 }, post(74, 111)],
};

const hinge = (held: 'barbell' | 'dumbbell', deep: boolean): Motion => ({
  view: 'side',
  a: stand(92, { th: 3, sh: -3 }),
  b: deep
    ? { torso: 112, ua: 0, fa: 0, th: 78, sh: -22, at: ['ankle', 92, ANKLE_Y] }
    : { torso: 102, ua: -4, fa: 0, th: 14, sh: -10, at: ['ankle', 92, ANKLE_Y] },
  props: [{ kind: held }],
});

const DEADLIFT: Motion = { ...hinge('barbell', true), a: { torso: 112, ua: 0, fa: 0, th: 78, sh: -22, at: ['ankle', 92, ANKLE_Y] }, b: stand(92) };

const KB_SWING: Motion = {
  view: 'side',
  a: { torso: 118, ua: -25, fa: -25, th: 35, sh: -12, at: ['ankle', 92, ANKLE_Y] },
  b: stand(92, { ua: 92, fa: 92 }),
  props: [{ kind: 'kettlebell' }],
};

const bentRow = (held: 'barbell' | 'dumbbell'): Motion => ({
  view: 'side',
  a: { torso: 115, ua: 0, fa: 0, th: 30, sh: -14, at: ['ankle', 92, ANKLE_Y] },
  b: { torso: 115, ua: -105, fa: 0, th: 30, sh: -14, at: ['ankle', 92, ANKLE_Y] },
  props: [{ kind: held }],
});

const DB_ROW: Motion = {
  view: 'side',
  a: { torso: 98, ua: 0, fa: 0, ua2: 4, fa2: 0, th: 8, sh: 0, th2: 90, sh2: -90, at: ['ankle', 70, ANKLE_Y] },
  b: { torso: 98, ua: -110, fa: 0, ua2: 4, fa2: 0, th: 8, sh: 0, th2: 90, sh2: -90, at: ['ankle', 70, ANKLE_Y] },
  props: [...flatBench(95, 175, 140), { kind: 'dumbbell' }],
};

const CHEST_SUPPORTED_ROW: Motion = {
  view: 'side',
  a: { torso: 128, ua: 0, fa: 0, th: 20, sh: -20, at: ['ankle', 70, ANKLE_Y] },
  b: { torso: 128, ua: -105, fa: 0, th: 20, sh: -20, at: ['ankle', 70, ANKLE_Y] },
  props: [{ kind: 'shape', points: [[76, 110], [123, 73], [128, 79], [81, 116]], tone: 'bench' }, post(102, 98), { kind: 'dumbbell' }],
};

const SEATED_ROW: Motion = {
  view: 'side',
  a: { torso: 160, ua: 88, fa: 88, th: 82, sh: 75, at: ['hip', 62, 160] },
  b: { torso: 186, ua: -55, fa: 82, th: 82, sh: 75, at: ['hip', 62, 160] },
  props: [rect(40, 167, 60, 7), { kind: 'shape', points: [[150, 150], [156, 150], [156, 184], [150, 184]], tone: 'frame' }, { kind: 'cable', from: [188, 150] }, post(188, 140)],
};

const INVERTED_ROW: Motion = {
  view: 'side',
  a: { torso: -100, ua: 178, fa: 178, th: 80, sh: 80, foot: 180, at: ['wrist', 60, 100] },
  b: { torso: -126, ua: 10, fa: 175, th: 54, sh: 54, foot: 180, at: ['wrist', 60, 100] },
  props: [{ kind: 'rod', from: [40, 100], to: [80, 100], width: 5 }, post(44, 100)],
};

const LAT_PULLDOWN: Motion = {
  view: 'side',
  a: { torso: 184, ua: 176, fa: 178, th: 90, sh: 0, at: ['hip', 92, 132] },
  b: { torso: 188, ua: 18, fa: 168, th: 90, sh: 0, at: ['hip', 92, 132] },
  props: [...seat(72, 118, 145), rect(118, 116, 14, 8, 'pad'), { kind: 'cable', from: [96, 6] }, { kind: 'handle' }],
};

const PULL_UP: Motion = {
  view: 'side',
  a: { torso: 180, ua: 180, fa: 180, th: 15, sh: -80, at: ['wrist', 100, 24] },
  b: { torso: 178, ua: 15, fa: 172, th: 30, sh: -70, at: ['wrist', 100, 24] },
  props: pullUpBar(24),
};

const OVERHEAD_PRESS: Motion = {
  view: 'side',
  scale: 0.84,
  a: stand(95, { ua: 32, fa: 172 }),
  b: stand(95, { ua: 178, fa: 180 }),
  props: [{ kind: 'barbell' }],
};

const SEATED_DB_PRESS: Motion = {
  view: 'side',
  a: { torso: 182, ua: 70, fa: 178, th: 90, sh: 0, at: ['hip', 86, 132] },
  b: { torso: 182, ua: 176, fa: 180, th: 90, sh: 0, at: ['hip', 86, 132] },
  props: [...seat(66, 110, 145, { x: 62, top: 70 }), { kind: 'dumbbell' }],
};

const LATERAL_RAISE: Motion = {
  view: 'front',
  a: { torso: 180, ua: 8, fa: 10, th: 5, sh: 0, at: ['hip', 100, 92] },
  b: { torso: 180, ua: 86, fa: 90, th: 5, sh: 0, at: ['hip', 100, 92] },
  props: [{ kind: 'dumbbell' }],
};

const CABLE_LATERAL: Motion = { ...LATERAL_RAISE, props: [{ kind: 'cable', from: [40, 178], one: true }, post(40, 170)] };

const FACE_PULL: Motion = {
  view: 'side',
  a: stand(80, { ua: 100, fa: 100 }),
  b: stand(80, { ua: -118, fa: 150 }),
  props: [{ kind: 'cable', from: [186, 56] }, post(186, 40), { kind: 'handle' }],
};

const REAR_DELT_FLY: Motion = {
  view: 'side',
  a: { torso: 100, ua: 4, fa: 6, th: 18, sh: -10, at: ['ankle', 80, ANKLE_Y] },
  b: { torso: 100, ua: -150, fa: -140, th: 18, sh: -10, at: ['ankle', 80, ANKLE_Y] },
  props: [{ kind: 'dumbbell' }],
};

const curl = (held: Prop): Motion => ({
  view: 'side',
  a: stand(95, { ua: 0, fa: 4 }),
  b: stand(95, { ua: 12, fa: 155 }),
  props: [held],
});

const PUSHDOWN: Motion = {
  view: 'side',
  a: stand(85, { torso: 172, ua: 4, fa: 150 }),
  b: stand(85, { torso: 172, ua: 0, fa: 4 }),
  props: [{ kind: 'cable', from: [128, 8] }, post(150, 8), { kind: 'handle' }],
};

const OVERHEAD_EXT: Motion = {
  view: 'side',
  scale: 0.84,
  a: stand(95, { ua: 172, fa: -20 }),
  b: stand(95, { ua: 172, fa: 178 }),
  props: [{ kind: 'dumbbell' }],
};

const SKULL_CRUSHER: Motion = {
  view: 'side',
  a: { torso: -90, ua: 168, fa: 176, th: 60, sh: 0, at: ['hip', 128, 112] },
  b: { torso: -90, ua: 162, fa: -105, th: 60, sh: 0, at: ['hip', 128, 112] },
  props: [...flatBench(42, 142, 125), { kind: 'barbell' }],
};

const squat = (arms: Partial<Pose>, held?: Prop, torsoB = 142): Motion => ({
  view: 'side',
  a: stand(92, arms),
  b: { torso: torsoB, th: 78, sh: -28, ua: 0, fa: 0, ...arms, at: ['ankle', 92, ANKLE_Y] },
  props: held ? [held] : [],
});

const BACK_SQUAT = squat({ ua: -62, fa: 118 }, { kind: 'barbell' });
const FRONT_SQUAT = squat({ ua: 95, fa: -80 }, { kind: 'barbell' }, 158);
const GOBLET_SQUAT = squat({ ua: 18, fa: 158 }, { kind: 'dumbbell' }, 152);
const BODYWEIGHT_SQUAT = squat({ ua: 90, fa: 90 });
const HACK_SQUAT: Motion = {
  ...squat({ ua: 20, fa: 160 }, undefined, 160),
  props: [{ kind: 'shape', points: [[60, 36], [68, 36], [80, 150], [72, 150]], tone: 'pad' }, post(64, 150)],
};

const LEG_PRESS: Motion = {
  view: 'side',
  a: { torso: -128, ua: 25, fa: 70, th: 150, sh: 62, at: ['hip', 70, 148] },
  b: { torso: -128, ua: 25, fa: 70, th: 122, sh: 120, at: ['hip', 70, 148] },
  props: [{ kind: 'shape', points: [[20, 110], [72, 160], [66, 167], [14, 117]], tone: 'bench' }, post(60, 164), { kind: 'footplate', on: 'ankle' }],
};

const LEG_EXTENSION: Motion = {
  view: 'side',
  a: { torso: 180, ua: 10, fa: 30, th: 90, sh: 0, at: ['hip', 80, 128] },
  b: { torso: 180, ua: 10, fa: 30, th: 90, sh: 86, at: ['hip', 80, 128] },
  props: [...seat(60, 128, 141, { x: 56, top: 70 }), { kind: 'handle', on: 'ankle' }],
};

const SPLIT_SQUAT: Motion = {
  view: 'side',
  a: { torso: 178, ua: 0, fa: 0, th: 8, sh: 0, th2: -20, sh2: -88, foot2: -150, at: ['ankle', 118, ANKLE_Y] },
  b: { torso: 168, ua: 0, fa: 0, th: 78, sh: -16, th2: -14, sh2: -150, foot2: -150, at: ['ankle', 118, ANKLE_Y] },
  props: [...flatBench(22, 62, 140), { kind: 'dumbbell' }],
};

const LUNGE: Motion = {
  view: 'side',
  a: { torso: 180, ua: 0, fa: 0, th: 22, sh: 0, th2: -22, sh2: -8, foot2: 40, at: ['ankle', 120, ANKLE_Y] },
  b: { torso: 176, ua: 0, fa: 0, th: 82, sh: -8, th2: -6, sh2: -82, foot2: 10, at: ['ankle', 120, ANKLE_Y] },
  props: [{ kind: 'dumbbell' }],
};

const LYING_LEG_CURL: Motion = {
  view: 'side',
  a: { torso: 90, ua: 0, fa: 15, th: -90, sh: -90, foot: 0, at: ['hip', 110, 118] },
  b: { torso: 90, ua: 0, fa: 15, th: -94, sh: -210, foot: -280, at: ['hip', 110, 118] },
  props: [...flatBench(40, 185, 131), { kind: 'handle', on: 'ankle' }],
};

const SEATED_LEG_CURL: Motion = {
  view: 'side',
  a: { torso: 186, ua: 10, fa: 40, th: 90, sh: 80, at: ['hip', 80, 128] },
  b: { torso: 186, ua: 10, fa: 40, th: 90, sh: -12, at: ['hip', 80, 128] },
  props: [...seat(60, 128, 141, { x: 52, top: 68 }), rect(100, 112, 30, 8, 'pad'), { kind: 'handle', on: 'ankle' }],
};

const HIP_THRUST: Motion = {
  view: 'side',
  a: { torso: -122, ua: 60, fa: 110, th: 122, sh: -14, at: ['shoulder', 64, 132] },
  b: { torso: -92, ua: 60, fa: 110, th: 88, sh: 2, at: ['shoulder', 64, 132] },
  props: [...flatBench(20, 72, 146), { kind: 'barbell' }],
};

const GLUTE_BRIDGE: Motion = {
  view: 'side',
  a: { torso: -90, ua: 85, fa: 85, th: 143, sh: -12, at: ['shoulder', 48, 171] },
  b: { torso: -64, ua: 85, fa: 85, th: 104, sh: -36, at: ['shoulder', 48, 171] },
};

const KICKBACK: Motion = {
  view: 'side',
  a: { torso: 162, ua: 30, fa: 60, th: 4, sh: 0, th2: 0, sh2: 0, at: ['hip', 96, 92] },
  b: { torso: 162, ua: 30, fa: 60, th: -48, sh: -36, th2: 0, sh2: 0, at: ['hip', 96, 92] },
  props: [{ kind: 'cable', from: [178, 178], on: 'ankle' }, post(184, 40), { kind: 'handle' }],
};

const HIP_ABDUCTION: Motion = {
  view: 'front',
  thighScale: 0.45,
  a: { torso: 180, ua: 12, fa: 20, th: 25, sh: 0, at: ['hip', 100, 132] },
  b: { torso: 180, ua: 12, fa: 20, th: 72, sh: -6, at: ['hip', 100, 132] },
  props: [rect(70, 138, 60, 7), post(100, 145)],
};

const CALF_RAISE: Motion = {
  view: 'side',
  a: stand(95, { foot: 90, at: ['toe', 108, 180] }),
  b: stand(95, { foot: 30, at: ['toe', 108, 180] }),
  props: [rect(90, 181, 40, 4, 'frame')],
};

const SEATED_CALF: Motion = {
  view: 'side',
  a: { torso: 182, ua: 20, fa: 60, th: 90, sh: 0, foot: 90, at: ['toe', 142, 180] },
  b: { torso: 182, ua: 20, fa: 60, th: 90, sh: 0, foot: 35, at: ['toe', 142, 180] },
  props: [...seat(58, 116, 141), rect(112, 120, 34, 8, 'pad')],
};

const PLANK: Motion = {
  view: 'side',
  a: { torso: 100, ua: 0, fa: 90, th: -80, sh: -80, foot: 0, at: ['elbow', 150, 178] },
  b: { torso: 98, ua: 0, fa: 90, th: -82, sh: -82, foot: 0, at: ['elbow', 150, 178] },
};

const KNEE_RAISE: Motion = {
  view: 'side',
  a: { torso: 180, ua: 180, fa: 180, th: 10, sh: -45, at: ['wrist', 100, 22] },
  b: { torso: 175, ua: 180, fa: 180, th: 105, sh: 5, at: ['wrist', 100, 22] },
  props: pullUpBar(22),
};

const CABLE_CRUNCH: Motion = {
  view: 'side',
  a: { torso: 172, ua: 160, fa: -40, th: 0, sh: -90, foot: -90, at: ['knee', 92, 177] },
  b: { torso: 100, ua: 120, fa: -20, th: 8, sh: -90, foot: -90, at: ['knee', 92, 177] },
  props: [{ kind: 'cable', from: [108, 8] }, post(130, 8), { kind: 'handle' }],
};

const AB_WHEEL: Motion = {
  view: 'side',
  a: { torso: 112, ua: 0, fa: 0, th: 0, sh: -90, foot: -90, at: ['knee', 62, 177] },
  b: { torso: 100, ua: 45, fa: 45, th: -45, sh: -90, foot: -90, at: ['knee', 62, 177] },
  props: [{ kind: 'wheel' }],
};

/** Motions of the built-in exercises, by id. */
// ---------- Cardio ----------
// Two poses with the arms and legs swapped: blending back and forth reads as a stride or a stroke.
const RUNNING: Motion = {
  view: 'side',
  a: { torso: 172, ua: -40, fa: 50, ua2: 40, fa2: 130, th: 45, sh: -15, th2: -25, sh2: -100, foot2: -20, at: ['hip', 100, 104] },
  b: { torso: 172, ua: 40, fa: 130, ua2: -40, fa2: 50, th: -25, sh: -100, foot: -20, th2: 45, sh2: -15, at: ['hip', 100, 104] },
};

const INCLINE_WALK: Motion = {
  view: 'side',
  a: { torso: 178, ua: -22, fa: 20, ua2: 22, fa2: 60, th: 22, sh: 10, th2: -20, sh2: -35, foot2: 60, at: ['hip', 96, 92] },
  b: { torso: 178, ua: 22, fa: 60, ua2: -22, fa2: 20, th: -20, sh: -35, foot: 60, th2: 22, sh2: 10, at: ['hip', 96, 92] },
  props: [{ kind: 'shape', points: [[30, 182], [178, 170], [178, 177], [30, 189]], tone: 'frame' }, { kind: 'rod', from: [170, 104], to: [176, 172], width: 5 }],
};

const CYCLING: Motion = {
  view: 'side',
  a: { torso: 155, ua: 60, fa: 100, th: 75, sh: -10, th2: 40, sh2: 15, at: ['hip', 88, 108] },
  b: { torso: 155, ua: 60, fa: 100, th: 40, sh: 15, th2: 75, sh2: -10, at: ['hip', 88, 108] },
  props: [
    rect(70, 113, 30, 6),
    { kind: 'rod', from: [86, 119], to: [124, 172], width: 5 },
    { kind: 'rod', from: [124, 172], to: [150, 90], width: 5 },
    { kind: 'rod', from: [146, 88], to: [164, 80], width: 5 },
    rect(70, 178, 100, 6, 'frame'),
  ],
};

const ROWING: Motion = {
  view: 'side',
  a: { torso: 150, ua: 95, fa: 95, th: 165, sh: 20, at: ['ankle', 140, 160] },
  b: { torso: 200, ua: -60, fa: 90, th: 92, sh: 92, at: ['ankle', 140, 160] },
  props: [
    rect(14, 171, 176, 5, 'frame'),
    { kind: 'shape', points: [[168, 138], [192, 138], [192, 171], [168, 171]], tone: 'frame' },
    { kind: 'cable', from: [170, 150] },
    { kind: 'handle' },
  ],
};

const ELLIPTICAL: Motion = {
  view: 'side',
  a: { torso: 178, ua: 30, fa: 70, ua2: -10, fa2: 60, th: 20, sh: -5, th2: -15, sh2: -10, at: ['hip', 92, 86] },
  b: { torso: 178, ua: -10, fa: 60, ua2: 30, fa2: 80, th: -15, sh: -10, th2: 20, sh2: -5, at: ['hip', 92, 86] },
  props: [rect(40, 178, 130, 6, 'frame'), { kind: 'rod', from: [126, 74], to: [150, 178], width: 5 }, { kind: 'handle' }],
};

const STAIR_CLIMBER: Motion = {
  view: 'side',
  a: { torso: 174, ua: 30, fa: 80, th: 70, sh: -5, th2: 0, sh2: 0, at: ['hip', 92, 92] },
  b: { torso: 174, ua: 30, fa: 80, th: 0, sh: 0, th2: 70, sh2: -5, at: ['hip', 92, 92] },
  props: [rect(112, 156, 70, 7, 'frame'), { kind: 'rod', from: [118, 112], to: [182, 112], width: 4 }, post(182, 112)],
};

const JUMP_ROPE: Motion = {
  view: 'side',
  a: { torso: 180, ua: 12, fa: 40, th: 12, sh: -10, foot: 90, at: ['hip', 98, 94] },
  b: { torso: 180, ua: 12, fa: 40, th: 2, sh: 0, foot: 30, at: ['hip', 98, 82] },
  // The rope runs from the hands to the floor just under the feet; the jump clears it.
  props: [{ kind: 'cable', from: [104, 186] }, { kind: 'handle' }],
};

const SWIMMING: Motion = {
  view: 'side',
  scale: 0.84,
  a: { torso: 90, ua: 90, fa: 90, ua2: -85, fa2: -80, th: -80, sh: -84, th2: -100, sh2: -96, at: ['hip', 84, 112] },
  b: { torso: 90, ua: -85, fa: -80, ua2: 90, fa2: 90, th: -100, sh: -96, th2: -80, sh2: -84, at: ['hip', 84, 112] },
  props: [{ kind: 'rod', from: [0, 104], to: [200, 104], width: 2 }],
};

// ---------- Extended library ----------
// Lying on the back: torso -90 (head to the left), anchored at the hip on the floor.
const FLOOR_HIP: Pose['at'] = ['hip', 104, 176];

const CRUNCH: Motion = {
  view: 'side',
  a: { torso: -90, ua: 60, fa: 150, th: 135, sh: -10, at: FLOOR_HIP },
  b: { torso: -122, ua: 60, fa: 150, th: 135, sh: -10, at: FLOOR_HIP },
};

const SIT_UP: Motion = { ...CRUNCH, b: { torso: -186, ua: 60, fa: 150, th: 135, sh: -10, at: FLOOR_HIP } };

const REVERSE_CRUNCH: Motion = {
  view: 'side',
  a: { torso: -90, ua: 92, fa: 92, th: 120, sh: 45, at: FLOOR_HIP },
  b: { torso: -90, ua: 92, fa: 92, th: 170, sh: 80, at: FLOOR_HIP },
};

const LEG_RAISE: Motion = {
  view: 'side',
  a: { torso: -90, ua: 92, fa: 92, th: 96, sh: 96, foot: 180, at: FLOOR_HIP },
  b: { torso: -90, ua: 92, fa: 92, th: 176, sh: 176, foot: 270, at: FLOOR_HIP },
};

const V_UP: Motion = {
  view: 'side',
  scale: 0.84,
  a: { torso: -96, ua: -92, fa: -92, th: 98, sh: 98, foot: 180, at: ['hip', 100, 176] },
  b: { torso: -138, ua: -222, fa: -222, th: 140, sh: 140, foot: 230, at: ['hip', 100, 176] },
};

const HOLLOW_HOLD: Motion = {
  view: 'side',
  scale: 0.84,
  a: { torso: -106, ua: -104, fa: -104, th: 110, sh: 110, foot: 200, at: FLOOR_HIP },
  b: { torso: -110, ua: -108, fa: -108, th: 114, sh: 114, foot: 204, at: FLOOR_HIP },
};

const FLUTTER_KICK: Motion = {
  view: 'side',
  a: { torso: -100, ua: 92, fa: 92, th: 100, sh: 100, th2: 120, sh2: 120, foot: 190, at: FLOOR_HIP },
  b: { torso: -100, ua: 92, fa: 92, th: 120, sh: 120, th2: 100, sh2: 100, foot: 210, at: FLOOR_HIP },
};

const BICYCLE: Motion = {
  view: 'side',
  a: { torso: -122, ua: -150, fa: 40, th: 160, sh: 70, th2: 105, sh2: 100, at: FLOOR_HIP },
  b: { torso: -122, ua: -150, fa: 40, th: 105, sh: 100, th2: 160, sh2: 70, at: FLOOR_HIP },
};

const DEAD_BUG: Motion = {
  view: 'side',
  scale: 0.9,
  a: { torso: -90, ua: 180, fa: 180, th: 180, sh: 90, at: FLOOR_HIP },
  b: { torso: -90, ua: 264, fa: 264, ua2: 180, fa2: 180, th: 180, sh: 90, th2: 98, sh2: 98, at: FLOOR_HIP },
};

const RUSSIAN_TWIST: Motion = {
  view: 'side',
  a: { torso: -160, ua: 40, fa: 70, th: 125, sh: 30, at: ['hip', 92, 176] },
  b: { torso: -160, ua: 85, fa: 120, th: 125, sh: 30, at: ['hip', 92, 176] },
  props: [{ kind: 'kettlebell' }],
};

// On hands and knees, facing right.
const BIRD_DOG: Motion = {
  view: 'side',
  scale: 0.88,
  a: { torso: 90, ua: 0, fa: 0, th: 0, sh: -90, foot: -90, at: ['knee', 90, 177] },
  b: { torso: 90, ua: 92, fa: 92, ua2: 0, fa2: 0, th: 0, sh: -90, th2: -92, sh2: -92, foot: -90, at: ['knee', 90, 177] },
};

const DONKEY_KICK: Motion = {
  view: 'side',
  a: { torso: 90, ua: 0, fa: 0, th: 0, sh: -90, foot: -90, at: ['knee', 76, 177] },
  b: { torso: 90, ua: 0, fa: 0, th: 0, sh: -90, th2: -100, sh2: -190, foot: -90, foot2: -100, at: ['knee', 76, 177] },
};

// Face down, head to the right.
const SUPERMAN: Motion = {
  view: 'side',
  scale: 0.84,
  a: { torso: 90, ua: 92, fa: 92, th: -90, sh: -90, foot: 180, at: ['hip', 86, 176] },
  b: { torso: 104, ua: 108, fa: 108, th: -102, sh: -102, foot: 170, at: ['hip', 86, 176] },
};

const MOUNTAIN_CLIMBER: Motion = {
  view: 'side',
  scale: 0.88,
  a: { torso: 112, ua: 0, fa: 0, th: 40, sh: -62, th2: -66, sh2: -66, foot: -20, foot2: -20, at: ['wrist', 162, 168] },
  b: { torso: 112, ua: 0, fa: 0, th: -66, sh: -66, th2: 40, sh2: -62, foot: -20, foot2: -20, at: ['wrist', 162, 168] },
};

const KNEE_PUSH_UP: Motion = {
  view: 'side',
  a: { torso: 112, ua: 0, fa: 0, th: -68, sh: -90, foot: -90, at: ['wrist', 150, 179] },
  b: { torso: 102, ua: -48, fa: 32, th: -78, sh: -90, foot: -90, at: ['wrist', 150, 179] },
};

const WALL_PUSH_UP: Motion = {
  view: 'side',
  a: { torso: 160, ua: 90, fa: 90, th: -18, sh: -18, foot: 70, at: ['ankle', 74, ANKLE_Y] },
  b: { torso: 152, ua: 40, fa: 120, th: -26, sh: -26, foot: 62, at: ['ankle', 74, ANKLE_Y] },
  props: [rect(150, 30, 8, 154, 'frame')],
};

const BURPEE: Motion = {
  view: 'side',
  a: stand(92, { ua: 135, fa: 140 }),
  b: { torso: 120, ua: 0, fa: 0, th: 100, sh: -30, at: ['ankle', 92, ANKLE_Y] },
};

const JUMPING_JACK: Motion = {
  view: 'front',
  a: { torso: 180, ua: 10, fa: 12, th: 4, sh: 0, at: ['hip', 100, 92] },
  b: { torso: 180, ua: 140, fa: 146, th: 20, sh: 14, at: ['hip', 100, 92] },
};

const BAND_WALK: Motion = {
  view: 'front',
  a: { torso: 176, ua: 20, fa: 60, th: 18, sh: -8, th2: 8, sh2: -2, at: ['hip', 100, 100] },
  b: { torso: 176, ua: 20, fa: 60, th: 8, sh: -2, th2: 18, sh2: -8, at: ['hip', 100, 100] },
};

const HIGH_KNEES: Motion = {
  view: 'side',
  a: { torso: 178, ua: -30, fa: 60, ua2: 40, fa2: 130, th: 95, sh: 0, th2: 0, sh2: -10, at: ['hip', 96, 94] },
  b: { torso: 178, ua: 40, fa: 130, ua2: -30, fa2: 60, th: 0, sh: -10, th2: 95, sh2: 0, at: ['hip', 96, 94] },
};

const FARMER_CARRY: Motion = {
  view: 'side',
  a: { torso: 180, ua: 2, fa: 2, th: 18, sh: 8, th2: -16, sh2: -30, foot2: 60, at: ['hip', 96, 93] },
  b: { torso: 180, ua: 2, fa: 2, th: -16, sh: -30, foot: 60, th2: 18, sh2: 8, at: ['hip', 96, 93] },
  props: [{ kind: 'dumbbell' }],
};

const FRONT_RAISE: Motion = {
  view: 'side',
  a: stand(95, { ua: 4, fa: 6 }),
  b: stand(95, { ua: 92, fa: 94 }),
  props: [{ kind: 'dumbbell' }],
};

const UPRIGHT_ROW: Motion = {
  view: 'side',
  a: stand(95, { ua: 4, fa: 4 }),
  b: stand(95, { ua: 60, fa: 168 }),
  props: [{ kind: 'barbell' }],
};

const WRIST_CURL: Motion = {
  view: 'side',
  a: { torso: 160, ua: 30, fa: 84, th: 90, sh: 0, at: ['hip', 80, 132] },
  b: { torso: 160, ua: 30, fa: 106, th: 90, sh: 0, at: ['hip', 80, 132] },
  props: [...seat(58, 104, 145), { kind: 'dumbbell' }],
};

const TRICEPS_KICKBACK: Motion = {
  view: 'side',
  a: { torso: 110, ua: -80, fa: 0, th: 20, sh: -10, at: ['ankle', 92, ANKLE_Y] },
  b: { torso: 110, ua: -80, fa: -82, th: 20, sh: -10, at: ['ankle', 92, ANKLE_Y] },
  props: [{ kind: 'dumbbell' }],
};

const DB_PULLOVER: Motion = {
  view: 'side',
  a: { torso: -90, ua: -98, fa: -100, th: 60, sh: 0, at: ['hip', 128, 112] },
  b: { torso: -90, ua: -184, fa: -182, th: 60, sh: 0, at: ['hip', 128, 112] },
  props: [...flatBench(42, 142, 125), { kind: 'dumbbell' }],
};

const STRAIGHT_ARM: Motion = {
  view: 'side',
  a: stand(80, { torso: 162, ua: 118, fa: 118 }),
  b: stand(80, { torso: 162, ua: -6, fa: -6 }),
  props: [{ kind: 'cable', from: [176, 12] }, post(186, 8), { kind: 'handle' }],
};

const WOODCHOPPER: Motion = {
  view: 'side',
  a: stand(84, { torso: 176, ua: 128, fa: 128 }),
  b: stand(84, { torso: 166, ua: 20, fa: 20, th: 12, sh: -8 }),
  props: [{ kind: 'cable', from: [180, 24] }, post(186, 16), { kind: 'handle' }],
};

const PALLOF: Motion = {
  view: 'side',
  a: stand(84, { ua: 0, fa: 90, th: 10, sh: -8 }),
  b: stand(84, { ua: 90, fa: 90, th: 10, sh: -8 }),
  props: [{ kind: 'cable', from: [184, 104] }, post(188, 96), { kind: 'handle' }],
};

const SIDE_BEND: Motion = {
  view: 'front',
  a: { torso: 180, ua: 4, fa: 4, th: 6, sh: 0, at: ['hip', 100, 92] },
  b: { torso: 164, ua: 4, fa: 4, th: 6, sh: 0, at: ['hip', 100, 92] },
  props: [{ kind: 'dumbbell', one: true }],
};

const STEP_UP: Motion = {
  view: 'side',
  a: { torso: 172, ua: 6, fa: 10, th: 70, sh: -5, th2: 0, sh2: 0, at: ['ankle', 110, 158] },
  b: { torso: 180, ua: 2, fa: 4, th: 0, sh: 0, th2: -12, sh2: -70, at: ['ankle', 110, 158] },
  props: [rect(92, 165, 52, 19, 'frame')],
};

const LATERAL_LUNGE: Motion = {
  view: 'front',
  a: { torso: 180, ua: 20, fa: 20, th: 14, sh: 0, at: ['hip', 100, 92] },
  b: { torso: 176, ua: 20, fa: 20, th: 40, sh: -12, th2: 52, sh2: 52, at: ['hip', 100, 118] },
};

const WALL_SIT: Motion = {
  view: 'side',
  a: { torso: 180, ua: 4, fa: 6, th: 90, sh: 0, at: ['hip', 62, 136] },
  b: { torso: 180, ua: 4, fa: 6, th: 88, sh: -2, at: ['hip', 62, 136] },
  props: [rect(40, 30, 8, 154, 'frame')],
};

const NORDIC: Motion = {
  view: 'side',
  a: { torso: 180, ua: 20, fa: 60, th: 0, sh: -90, foot: -90, at: ['knee', 66, 177] },
  b: { torso: 126, ua: 70, fa: 90, th: -54, sh: -90, foot: -90, at: ['knee', 66, 177] },
  props: [rect(14, 172, 30, 8, 'pad')],
};

const STANDING_LEG_CURL: Motion = {
  view: 'side',
  a: stand(92, { torso: 170, ua: 40, fa: 80 }),
  b: stand(92, { torso: 170, ua: 40, fa: 80, th2: -4, sh2: -110 }),
  props: [post(150, 70), { kind: 'handle', on: 'ankle' }],
};

const TIBIALIS_RAISE: Motion = {
  view: 'side',
  a: stand(78, { torso: 186, foot: 90 }),
  b: stand(78, { torso: 186, foot: 128 }),
  props: [rect(50, 30, 8, 154, 'frame')],
};

const DEAD_HANG: Motion = {
  view: 'side',
  scale: 0.84,
  a: { torso: 180, ua: 180, fa: 180, th: 14, sh: -40, at: ['wrist', 100, 16] },
  b: { torso: 182, ua: 180, fa: 180, th: 10, sh: -46, at: ['wrist', 100, 16] },
  props: pullUpBar(16),
};

const NECK: Motion = {
  view: 'side',
  a: { torso: 182, ua: 20, fa: 60, th: 90, sh: 0, at: ['hip', 80, 132] },
  b: { torso: 172, ua: 20, fa: 60, th: 90, sh: 0, at: ['hip', 80, 132] },
  props: seat(58, 104, 145),
};

const HIP_ADDUCTION: Motion = { ...HIP_ABDUCTION, a: HIP_ABDUCTION.b, b: HIP_ABDUCTION.a };

/** The extended library: its own movement where it differs, otherwise the closest one. */
const MORE_MOTIONS: Record<string, Motion> = {
  // Chest
  decline_bench_press: lyingPress('barbell'),
  decline_db_press: lyingPress('dumbbell'),
  db_fly: lyingPress('dumbbell'),
  incline_db_fly: inclinePress('dumbbell'),
  high_low_cable_fly: CABLE_FLY,
  low_high_cable_fly: CABLE_FLY,
  pec_deck: CABLE_FLY,
  incline_machine_press: MACHINE_PRESS,
  smith_bench_press: lyingPress('barbell'),
  wide_push_up: PUSH_UP,
  incline_push_up: WALL_PUSH_UP,
  decline_push_up: PUSH_UP,
  knee_push_up: KNEE_PUSH_UP,
  wall_push_up: WALL_PUSH_UP,
  archer_push_up: PUSH_UP,
  diamond_push_up: PUSH_UP,
  // Back
  chin_up: PULL_UP,
  wide_pull_up: PULL_UP,
  close_grip_pulldown: LAT_PULLDOWN,
  neutral_grip_pulldown: LAT_PULLDOWN,
  single_arm_pulldown: LAT_PULLDOWN,
  straight_arm_pulldown: STRAIGHT_ARM,
  db_pullover: DB_PULLOVER,
  machine_pullover: STRAIGHT_ARM,
  pendlay_row: bentRow('barbell'),
  t_bar_row: bentRow('barbell'),
  machine_row: SEATED_ROW,
  meadows_row: DB_ROW,
  trx_row: INVERTED_ROW,
  band_row: SEATED_ROW,
  db_shrug: FARMER_CARRY,
  barbell_shrug: UPRIGHT_ROW,
  cable_shrug: FARMER_CARRY,
  prone_y_raise: SUPERMAN,
  prone_t_raise: SUPERMAN,
  prone_w_raise: SUPERMAN,
  reverse_snow_angel: SUPERMAN,
  farmers_carry: FARMER_CARRY,
  rack_pull: DEADLIFT,
  back_extension: hinge('dumbbell', false),
  good_morning: { ...hinge('barbell', false), a: stand(92, { ua: -62, fa: 118 }), b: { torso: 102, ua: -62, fa: 118, th: 14, sh: -10, at: ['ankle', 92, ANKLE_Y] } },
  superman: SUPERMAN,
  reverse_hyper: SUPERMAN,
  // Shoulders
  arnold_press: SEATED_DB_PRESS,
  front_raise: FRONT_RAISE,
  cable_front_raise: { ...FRONT_RAISE, props: [{ kind: 'cable', from: [60, 178] }, post(60, 170), { kind: 'handle' }] },
  machine_shoulder_press: SEATED_DB_PRESS,
  landmine_press: OVERHEAD_PRESS,
  leaning_cable_lateral: CABLE_LATERAL,
  machine_lateral_raise: LATERAL_RAISE,
  upright_row: UPRIGHT_ROW,
  lu_raise: LATERAL_RAISE,
  bent_over_reverse_fly: REAR_DELT_FLY,
  cable_rear_delt_fly: REAR_DELT_FLY,
  rear_delt_row: bentRow('dumbbell'),
  pike_push_up: PUSH_UP,
  external_rotation: FACE_PULL,
  internal_rotation: FACE_PULL,
  cable_external_rotation: FACE_PULL,
  side_lying_external_rotation: FACE_PULL,
  band_pull_apart: REAR_DELT_FLY,
  cuban_rotation: UPRIGHT_ROW,
  // Arms
  ez_bar_curl: curl({ kind: 'barbell' }),
  alternating_db_curl: curl({ kind: 'dumbbell' }),
  cross_body_hammer_curl: curl({ kind: 'dumbbell' }),
  incline_db_curl: curl({ kind: 'dumbbell' }),
  preacher_curl: curl({ kind: 'barbell' }),
  concentration_curl: curl({ kind: 'dumbbell' }),
  bayesian_curl: curl({ kind: 'handle' }),
  spider_curl: curl({ kind: 'dumbbell' }),
  machine_curl: curl({ kind: 'handle' }),
  zottman_curl: curl({ kind: 'dumbbell' }),
  band_curl: curl({ kind: 'handle' }),
  rope_pushdown: PUSHDOWN,
  straight_bar_pushdown: PUSHDOWN,
  reverse_grip_pushdown: PUSHDOWN,
  single_arm_cable_ext: PUSHDOWN,
  lying_triceps_ext: { ...SKULL_CRUSHER, props: [...flatBench(42, 142, 125), { kind: 'dumbbell' }] },
  db_overhead_ext: OVERHEAD_EXT,
  triceps_kickback: TRICEPS_KICKBACK,
  bench_dip: DIP,
  band_triceps_ext: PUSHDOWN,
  // Forearms
  wrist_curl: WRIST_CURL,
  reverse_wrist_curl: WRIST_CURL,
  reverse_curl: curl({ kind: 'barbell' }),
  plate_pinch: FARMER_CARRY,
  dead_hang: DEAD_HANG,
  wrist_roller: FRONT_RAISE,
  finger_curl: WRIST_CURL,
  grip_squeeze: WRIST_CURL,
  // Core
  crunch: CRUNCH,
  decline_crunch: CRUNCH,
  reverse_crunch: REVERSE_CRUNCH,
  hanging_leg_raise: KNEE_RAISE,
  captains_chair_raise: KNEE_RAISE,
  lying_leg_raise: LEG_RAISE,
  v_up: V_UP,
  sit_up: SIT_UP,
  machine_crunch: CABLE_CRUNCH,
  flutter_kick: FLUTTER_KICK,
  scissor_kick: FLUTTER_KICK,
  russian_twist: RUSSIAN_TWIST,
  bicycle_crunch: BICYCLE,
  side_plank: PLANK,
  cable_woodchopper: WOODCHOPPER,
  low_high_woodchopper: { ...WOODCHOPPER, a: WOODCHOPPER.b, b: WOODCHOPPER.a },
  side_bend: SIDE_BEND,
  heel_touch: CRUNCH,
  dead_bug: DEAD_BUG,
  bird_dog: BIRD_DOG,
  hollow_hold: HOLLOW_HOLD,
  stomach_vacuum: NECK,
  bear_hold: BIRD_DOG,
  pallof_press: PALLOF,
  ball_rollout: AB_WHEEL,
  plank_shoulder_tap: MOUNTAIN_CLIMBER,
  mountain_climber: MOUNTAIN_CLIMBER,
  suitcase_carry: FARMER_CARRY,
  // Glutes
  smith_hip_thrust: HIP_THRUST,
  db_hip_thrust: HIP_THRUST,
  single_leg_glute_bridge: GLUTE_BRIDGE,
  sumo_deadlift: DEADLIFT,
  machine_glute_kickback: KICKBACK,
  donkey_kick: DONKEY_KICK,
  standing_kickback: KICKBACK,
  frog_pump: GLUTE_BRIDGE,
  reverse_lunge: LUNGE,
  step_up: STEP_UP,
  lateral_step_up: STEP_UP,
  curtsy_lunge: LUNGE,
  clamshell: HIP_ABDUCTION,
  fire_hydrant: DONKEY_KICK,
  banded_lateral_walk: BAND_WALK,
  monster_walk: BAND_WALK,
  // Legs
  smith_squat: BACK_SQUAT,
  narrow_leg_press: LEG_PRESS,
  forward_lunge: LUNGE,
  sissy_squat: BODYWEIGHT_SQUAT,
  wall_sit: WALL_SIT,
  spanish_squat: BODYWEIGHT_SQUAT,
  jump_squat: BODYWEIGHT_SQUAT,
  chair_squat: BODYWEIGHT_SQUAT,
  burpee: BURPEE,
  stiff_leg_deadlift: hinge('barbell', true),
  standing_leg_curl: STANDING_LEG_CURL,
  nordic_curl: NORDIC,
  glute_ham_raise: NORDIC,
  single_leg_rdl: hinge('dumbbell', true),
  cable_pull_through: KB_SWING,
  ball_hamstring_curl: GLUTE_BRIDGE,
  slider_hamstring_curl: GLUTE_BRIDGE,
  inchworm: { ...hinge('dumbbell', true), props: [] },
  hip_adduction: HIP_ADDUCTION,
  cable_adduction: HIP_ADDUCTION,
  side_lying_adduction: HIP_ADDUCTION,
  copenhagen_plank: PLANK,
  sumo_squat: GOBLET_SQUAT,
  cossack_squat: LATERAL_LUNGE,
  lateral_lunge: LATERAL_LUNGE,
  band_adduction: HIP_ADDUCTION,
  cable_abduction: HIP_ABDUCTION,
  side_lying_leg_raise: HIP_ABDUCTION,
  side_plank_abduction: HIP_ABDUCTION,
  band_abduction: HIP_ABDUCTION,
  // Calves
  leg_press_calf_raise: CALF_RAISE,
  smith_calf_raise: CALF_RAISE,
  single_leg_calf_raise: CALF_RAISE,
  donkey_calf_raise: CALF_RAISE,
  bodyweight_calf_raise: CALF_RAISE,
  tibialis_raise: TIBIALIS_RAISE,
  farmers_walk_toes: FARMER_CARRY,
  // Neck
  neck_flexion: NECK,
  neck_extension: NECK,
  lateral_neck_flexion: NECK,
  neck_isometric: NECK,
  neck_rotation: NECK,
  chin_tuck: NECK,
  // Conditioning
  jumping_jack: JUMPING_JACK,
  high_knees: HIGH_KNEES,
  bear_crawl: BIRD_DOG,
};

export const MOTIONS: Record<string, Motion> = {
  bench_press: lyingPress('barbell'),
  db_bench_press: lyingPress('dumbbell'),
  close_grip_bench: lyingPress('barbell', true),
  incline_bench_press: inclinePress('barbell'),
  incline_db_press: inclinePress('dumbbell'),
  machine_chest_press: MACHINE_PRESS,
  cable_fly: CABLE_FLY,
  push_up: PUSH_UP,
  dip: DIP,
  assisted_dip: DIP,
  deadlift: DEADLIFT,
  romanian_deadlift: hinge('barbell', false),
  db_romanian_deadlift: hinge('dumbbell', false),
  kb_swing: KB_SWING,
  barbell_row: bentRow('barbell'),
  db_row: DB_ROW,
  chest_supported_row: CHEST_SUPPORTED_ROW,
  seated_cable_row: SEATED_ROW,
  inverted_row: INVERTED_ROW,
  lat_pulldown: LAT_PULLDOWN,
  pull_up: PULL_UP,
  assisted_pull_up: PULL_UP,
  overhead_press: OVERHEAD_PRESS,
  db_shoulder_press: SEATED_DB_PRESS,
  lateral_raise: LATERAL_RAISE,
  cable_lateral_raise: CABLE_LATERAL,
  face_pull: FACE_PULL,
  rear_delt_fly: REAR_DELT_FLY,
  barbell_curl: curl({ kind: 'barbell' }),
  db_curl: curl({ kind: 'dumbbell' }),
  hammer_curl: curl({ kind: 'dumbbell' }),
  cable_curl: { ...curl({ kind: 'handle' }), props: [{ kind: 'cable', from: [140, 180] }, { kind: 'handle' }] },
  triceps_pushdown: PUSHDOWN,
  overhead_triceps_ext: OVERHEAD_EXT,
  skull_crusher: SKULL_CRUSHER,
  back_squat: BACK_SQUAT,
  front_squat: FRONT_SQUAT,
  goblet_squat: GOBLET_SQUAT,
  bodyweight_squat: BODYWEIGHT_SQUAT,
  hack_squat: HACK_SQUAT,
  leg_press: LEG_PRESS,
  leg_extension: LEG_EXTENSION,
  bulgarian_split_squat: SPLIT_SQUAT,
  walking_lunge: LUNGE,
  lying_leg_curl: LYING_LEG_CURL,
  seated_leg_curl: SEATED_LEG_CURL,
  hip_thrust: HIP_THRUST,
  glute_bridge: GLUTE_BRIDGE,
  cable_kickback: KICKBACK,
  hip_abduction: HIP_ABDUCTION,
  standing_calf_raise: CALF_RAISE,
  seated_calf_raise: SEATED_CALF,
  plank: PLANK,
  hanging_knee_raise: KNEE_RAISE,
  cable_crunch: CABLE_CRUNCH,
  ab_wheel: AB_WHEEL,
  running: RUNNING,
  incline_walk: INCLINE_WALK,
  cycling: CYCLING,
  rowing_machine: ROWING,
  elliptical: ELLIPTICAL,
  stair_climber: STAIR_CLIMBER,
  jump_rope: JUMP_ROPE,
  swimming: SWIMMING,
  ...MORE_MOTIONS,
};

/** A typical movement for the muscle and equipment, for exercises you wrote yourself. */
const BY_MUSCLE: Record<MuscleGroup, (eq: Exercise['equipment']) => Motion> = {
  chest: (eq) => (eq === 'bodyweight' ? PUSH_UP : eq === 'cable' ? CABLE_FLY : eq === 'machine' ? MACHINE_PRESS : lyingPress(eq === 'dumbbell' ? 'dumbbell' : 'barbell')),
  back: (eq) => (eq === 'bodyweight' ? PULL_UP : eq === 'cable' || eq === 'machine' ? LAT_PULLDOWN : bentRow(eq === 'dumbbell' ? 'dumbbell' : 'barbell')),
  shoulders: (eq) => (eq === 'dumbbell' ? LATERAL_RAISE : eq === 'cable' ? CABLE_LATERAL : OVERHEAD_PRESS),
  biceps: (eq) => curl({ kind: eq === 'dumbbell' ? 'dumbbell' : eq === 'cable' ? 'handle' : 'barbell' }),
  triceps: (eq) => (eq === 'cable' ? PUSHDOWN : eq === 'bodyweight' ? DIP : OVERHEAD_EXT),
  quads: (eq) => (eq === 'machine' ? LEG_PRESS : eq === 'bodyweight' ? BODYWEIGHT_SQUAT : eq === 'dumbbell' ? GOBLET_SQUAT : BACK_SQUAT),
  hamstrings: (eq) => (eq === 'machine' ? LYING_LEG_CURL : hinge(eq === 'dumbbell' ? 'dumbbell' : 'barbell', false)),
  glutes: (eq) => (eq === 'cable' ? KICKBACK : eq === 'bodyweight' ? GLUTE_BRIDGE : HIP_THRUST),
  calves: (eq) => (eq === 'machine' ? SEATED_CALF : CALF_RAISE),
  core: (eq) => (eq === 'cable' ? CABLE_CRUNCH : eq === 'bodyweight' ? PLANK : KNEE_RAISE),
  forearms: () => WRIST_CURL,
  adductors: (eq) => (eq === 'machine' || eq === 'cable' ? HIP_ADDUCTION : LATERAL_LUNGE),
  abductors: () => HIP_ABDUCTION,
  neck: () => NECK,
};

export function motionFor(e: Pick<Exercise, 'id' | 'primaryMuscle' | 'equipment'> & { loadType?: Exercise['loadType'] }): Motion {
  if (MOTIONS[e.id]) return MOTIONS[e.id];
  // Self-written cardio: a bike for machines, otherwise running.
  if (e.loadType === 'cardio') return e.equipment === 'machine' ? CYCLING : RUNNING;
  return BY_MUSCLE[e.primaryMuscle](e.equipment);
}
