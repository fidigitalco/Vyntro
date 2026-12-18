/**
 * A tiny 2D "rig" that draws a shaded figure doing an exercise: two key poses
 * (start and end) per movement, blended over time. Pure geometry with no React,
 * so it can be tested and previewed outside the app.
 *
 * Side view: the figure faces right (+x). Angles are in degrees and absolute:
 * 0 points straight down, 90 forward (right), 180 up, -90 back (left).
 * Front view: limbs are mirrored around the centre line; angles are measured
 * from straight down, positive = away from the body.
 */
import type { MuscleGroup } from '../../domain/models';

export type Joint = 'hip' | 'shoulder' | 'elbow' | 'wrist' | 'knee' | 'ankle' | 'toe' | 'head';

export interface Pose {
  torso: number;
  /** Upper arm, forearm, thigh, shin, foot. */
  ua: number;
  fa: number;
  th: number;
  sh: number;
  foot?: number;
  /** The far-side arm and leg, when they differ (split stance, one-arm row). */
  ua2?: number;
  fa2?: number;
  th2?: number;
  sh2?: number;
  foot2?: number;
  /** The joint that is placed at (x, y); the rest of the body hangs from it. */
  at: [Joint, number, number];
}

export type Prop =
  /** Held or attached things follow the hand (or the ankle). In the front view they go in both hands unless `one`. */
  | { kind: 'barbell' | 'dumbbell' | 'kettlebell' | 'handle' | 'wheel' | 'footplate'; on?: 'wrist' | 'ankle'; one?: boolean }
  | { kind: 'cable'; from: [number, number]; on?: 'wrist' | 'ankle'; one?: boolean }
  | { kind: 'shape'; points: [number, number][]; tone?: 'bench' | 'frame' | 'pad' }
  | { kind: 'rod'; from: [number, number]; to: [number, number]; width?: number };

export interface Motion {
  view: 'side' | 'front';
  a: Pose;
  b: Pose;
  props?: Prop[];
  /** Front view: how long the thighs look (short when seated, pointing at the viewer). */
  thighScale?: number;
  /** Shrinks the figure towards the floor, for movements that reach far overhead. */
  scale?: number;
}

// ---------- Body ----------

export const BONE = { torso: 52, neck: 7, head: 10, ua: 29, fa: 26, th: 44, sh: 42, foot: 13 } as const;
export const WIDTH = { torso: 27, ua: 11, fa: 9, th: 16, sh: 11, neck: 9 } as const;
export const GROUND = 184;

type P = [number, number];
const rad = (d: number) => (d * Math.PI) / 180;
const dir = (a: number): P => [Math.sin(rad(a)), Math.cos(rad(a))];
const add = (p: P, a: number, len: number): P => {
  const d = dir(a);
  return [p[0] + d[0] * len, p[1] + d[1] * len];
};

export interface Skeleton {
  hip: P;
  shoulder: P;
  head: P;
  near: Limbs;
  far: Limbs;
}
interface Limbs {
  shoulder: P;
  elbow: P;
  wrist: P;
  hip: P;
  knee: P;
  ankle: P;
  toe: P;
}

function solveSide(p: Pose): Skeleton {
  const hip: P = [0, 0];
  const shoulder = add(hip, p.torso, BONE.torso);
  const head = add(shoulder, p.torso, BONE.neck + BONE.head);
  const limbs = (ua: number, fa: number, th: number, sh: number, foot: number): Limbs => {
    const elbow = add(shoulder, ua, BONE.ua);
    const wrist = add(elbow, fa, BONE.fa);
    const knee = add(hip, th, BONE.th);
    const ankle = add(knee, sh, BONE.sh);
    const toe = add(ankle, foot, BONE.foot);
    return { shoulder, elbow, wrist, hip, knee, ankle, toe };
  };
  const near = limbs(p.ua, p.fa, p.th, p.sh, p.foot ?? 90);
  const far = limbs(p.ua2 ?? p.ua, p.fa2 ?? p.fa, p.th2 ?? p.th, p.sh2 ?? p.sh, p.foot2 ?? p.foot ?? 90);
  return place({ hip, shoulder, head, near, far }, p.at);
}

/** Front view: shoulders and hips are spread to both sides of the centre line. */
function solveFront(p: Pose, thighScale: number): Skeleton {
  const hip: P = [0, 0];
  const shoulder: P = [0, -BONE.torso];
  const head: P = [0, -BONE.torso - BONE.neck - BONE.head];
  const side = (s: 1 | -1): Limbs => {
    const sh: P = [s * 16, shoulder[1] + 3];
    const hp: P = [s * 8, 0];
    const elbow = add(sh, s * p.ua, BONE.ua);
    const wrist = add(elbow, s * p.fa, BONE.fa);
    const knee = add(hp, s * p.th, BONE.th * thighScale);
    const ankle = add(knee, s * p.sh, BONE.sh);
    const toe = add(ankle, s * 90, 4);
    return { shoulder: sh, elbow, wrist, hip: hp, knee, ankle, toe };
  };
  return place({ hip, shoulder, head, near: side(1), far: side(-1) }, p.at);
}

function jointOf(s: Skeleton, j: Joint): P {
  if (j === 'hip') return s.hip;
  if (j === 'shoulder') return s.shoulder;
  if (j === 'head') return s.head;
  return s.near[j];
}

function place(s: Skeleton, at: Pose['at']): Skeleton {
  const j = jointOf(s, at[0]);
  const dx = at[1] - j[0];
  const dy = at[2] - j[1];
  const m = (p: P): P => [p[0] + dx, p[1] + dy];
  const ml = (l: Limbs): Limbs => ({
    shoulder: m(l.shoulder),
    elbow: m(l.elbow),
    wrist: m(l.wrist),
    hip: m(l.hip),
    knee: m(l.knee),
    ankle: m(l.ankle),
    toe: m(l.toe),
  });
  return { hip: m(s.hip), shoulder: m(s.shoulder), head: m(s.head), near: ml(s.near), far: ml(s.far) };
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpOpt = (a: number | undefined, b: number | undefined, fa: number, fb: number, t: number) => lerp(a ?? fa, b ?? fb, t);

export function blend(a: Pose, b: Pose, t: number): Pose {
  return {
    torso: lerp(a.torso, b.torso, t),
    ua: lerp(a.ua, b.ua, t),
    fa: lerp(a.fa, b.fa, t),
    th: lerp(a.th, b.th, t),
    sh: lerp(a.sh, b.sh, t),
    foot: lerpOpt(a.foot, b.foot, 90, 90, t),
    ua2: lerpOpt(a.ua2, b.ua2, a.ua, b.ua, t),
    fa2: lerpOpt(a.fa2, b.fa2, a.fa, b.fa, t),
    th2: lerpOpt(a.th2, b.th2, a.th, b.th, t),
    sh2: lerpOpt(a.sh2, b.sh2, a.sh, b.sh, t),
    foot2: lerpOpt(a.foot2, b.foot2, a.foot ?? 90, b.foot ?? 90, t),
    at: [a.at[0], lerp(a.at[1], b.at[1], t), lerp(a.at[2], b.at[2], t)],
  };
}

export function solve(m: Motion, t: number): Skeleton {
  const pose = blend(m.a, m.b, t);
  const s = m.view === 'front' ? solveFront(pose, m.thighScale ?? 1) : solveSide(pose);
  return m.scale ? scaled(s, m.scale) : s;
}

/** Scales the figure around the middle of the floor line. */
function scaled(s: Skeleton, k: number): Skeleton {
  const m = (p: P): P => [100 + (p[0] - 100) * k, GROUND + (p[1] - GROUND) * k];
  const ml = (l: Limbs): Limbs => ({
    shoulder: m(l.shoulder),
    elbow: m(l.elbow),
    wrist: m(l.wrist),
    hip: m(l.hip),
    knee: m(l.knee),
    ankle: m(l.ankle),
    toe: m(l.toe),
  });
  return { hip: m(s.hip), shoulder: m(s.shoulder), head: m(s.head), near: ml(s.near), far: ml(s.far) };
}

// ---------- Drawing list (shared by the app and previews) ----------

export type Shape =
  | { type: 'line'; from: P; to: P; width: number; color: string; opacity?: number }
  | { type: 'circle'; at: P; r: number; color: string; opacity?: number; stroke?: string }
  | { type: 'poly'; points: P[]; color: string; opacity?: number };

const SKIN = { near: '#AEB7C0', far: '#7D8791', light: '#E3E8EC', shade: '#5E6770' };
export const HIGHLIGHT = { primary: '#FF8A3D', secondary: '#FFC08A', glow: '#FF6A00' };
const PROP = { metal: '#3A4048', plate: '#20252B', plateRim: '#59616B', bench: '#2B3138', pad: '#3B434C', cable: '#8A939C' };

/** A limb drawn as a rounded capsule with a soft highlight along it, so it reads as 3D. */
function capsule(out: Shape[], from: P, to: P, width: number, tone: 'near' | 'far') {
  const base = tone === 'near' ? SKIN.near : SKIN.far;
  out.push({ type: 'line', from, to, width: width + 2, color: SKIN.shade, opacity: 0.6 });
  out.push({ type: 'line', from, to, width, color: base });
  const off: P = [-width * 0.18, -width * 0.18];
  out.push({
    type: 'line',
    from: [from[0] + off[0], from[1] + off[1]],
    to: [to[0] + off[0], to[1] + off[1]],
    width: width * 0.35,
    color: SKIN.light,
    opacity: tone === 'near' ? 0.45 : 0.18,
  });
}

/** Which bone a muscle sits on, and on which side of it (+1 front, -1 back). */
const MUSCLE_ON: Record<MuscleGroup, { bone: 'torso' | 'neck' | 'ua' | 'fa' | 'th' | 'sh' | 'shoulder' | 'hip'; side: 1 | -1; from: number; to: number }> = {
  chest: { bone: 'torso', side: 1, from: 0.6, to: 0.9 },
  core: { bone: 'torso', side: 1, from: 0.12, to: 0.55 },
  back: { bone: 'torso', side: -1, from: 0.35, to: 0.92 },
  shoulders: { bone: 'shoulder', side: 1, from: 0, to: 0 },
  biceps: { bone: 'ua', side: 1, from: 0.2, to: 0.85 },
  triceps: { bone: 'ua', side: -1, from: 0.15, to: 0.85 },
  quads: { bone: 'th', side: 1, from: 0.15, to: 0.88 },
  hamstrings: { bone: 'th', side: -1, from: 0.2, to: 0.9 },
  glutes: { bone: 'hip', side: -1, from: 0, to: 0 },
  calves: { bone: 'sh', side: -1, from: 0.12, to: 0.6 },
  forearms: { bone: 'fa', side: 1, from: 0.1, to: 0.75 },
  adductors: { bone: 'th', side: 1, from: 0.08, to: 0.55 },
  abductors: { bone: 'hip', side: 1, from: 0, to: 0 },
  neck: { bone: 'neck', side: -1, from: 0, to: 0.42 },
};

/** The side of a bone that counts as its "front" (where biceps, quads and chest are). */
function frontNormal(from: P, to: P, bone: 'torso' | 'neck' | 'ua' | 'fa' | 'th' | 'sh'): P {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy) || 1;
  const d: P = [dx / len, dy / len];
  // Torso points up from the hips; limbs point down from their joint.
  return bone === 'torso' || bone === 'neck' ? [-d[1], d[0]] : [d[1], -d[0]];
}

function muscle(out: Shape[], s: Skeleton, l: Limbs, m: MuscleGroup, level: 'primary' | 'secondary', front: boolean, far: boolean) {
  const spec = MUSCLE_ON[m];
  const color = level === 'primary' ? HIGHLIGHT.primary : HIGHLIGHT.secondary;
  const opacity = (level === 'primary' ? 0.95 : 0.75) * (far ? 0.55 : 1);
  if (spec.bone === 'shoulder' || spec.bone === 'hip') {
    const c = spec.bone === 'shoulder' ? l.shoulder : l.hip;
    const back = spec.bone === 'hip' && !front ? -1 : 0;
    const n = frontNormal(s.hip, s.shoulder, 'torso');
    const at: P = [c[0] + n[0] * back * 7, c[1] + n[1] * back * 7];
    const r = spec.bone === 'shoulder' ? 8 : 10;
    if (level === 'primary' && !far) out.push({ type: 'circle', at, r: r + 4, color: HIGHLIGHT.glow, opacity: 0.25 });
    out.push({ type: 'circle', at, r, color, opacity });
    return;
  }
  const [a, b, w] =
    spec.bone === 'torso'
      ? [s.hip, s.shoulder, WIDTH.torso]
      : spec.bone === 'neck'
        ? [s.shoulder, s.head, WIDTH.neck]
      : spec.bone === 'ua'
        ? [l.shoulder, l.elbow, WIDTH.ua]
      : spec.bone === 'fa'
        ? [l.elbow, l.wrist, WIDTH.fa]
        : spec.bone === 'th'
          ? [l.hip, l.knee, WIDTH.th]
          : [l.knee, l.ankle, WIDTH.sh];
  const n = front ? ([0, 0] as P) : frontNormal(a, b, spec.bone);
  const off = spec.side * w * 0.24;
  const p = (f: number): P => [a[0] + (b[0] - a[0]) * f + n[0] * off, a[1] + (b[1] - a[1]) * f + n[1] * off];
  const width = front ? w * 0.7 : w * 0.55;
  if (level === 'primary' && !far) out.push({ type: 'line', from: p(spec.from), to: p(spec.to), width: width + 6, color: HIGHLIGHT.glow, opacity: 0.22 });
  out.push({ type: 'line', from: p(spec.from), to: p(spec.to), width, color, opacity });
}

function drawProp(out: Shape[], prop: Prop, s: Skeleton, side: 'near' | 'far' = 'near') {
  if (prop.kind === 'shape') {
    const color = prop.tone === 'pad' ? PROP.pad : prop.tone === 'frame' ? PROP.metal : PROP.bench;
    out.push({ type: 'poly', points: prop.points, color });
    return;
  }
  if (prop.kind === 'rod') {
    out.push({ type: 'line', from: prop.from, to: prop.to, width: prop.width ?? 5, color: PROP.metal });
    return;
  }
  const l = side === 'near' ? s.near : s.far;
  const at = prop.on === 'ankle' ? l.ankle : l.wrist;
  if (prop.kind === 'cable') {
    // The far hand's pulley mirrors the near one around the body's centre line.
    const from: P = side === 'near' ? prop.from : [2 * s.hip[0] - prop.from[0], prop.from[1]];
    out.push({ type: 'line', from, to: at, width: 1.5, color: PROP.cable });
    out.push({ type: 'circle', at: from, r: 4, color: PROP.metal });
    out.push({ type: 'circle', at, r: 3.5, color: PROP.metal });
    return;
  }
  if (prop.kind === 'barbell') {
    out.push({ type: 'circle', at, r: 15, color: PROP.plate, stroke: PROP.plateRim });
    out.push({ type: 'circle', at, r: 3, color: PROP.plateRim });
    return;
  }
  if (prop.kind === 'dumbbell') {
    out.push({ type: 'line', from: [at[0] - 7, at[1]], to: [at[0] + 7, at[1]], width: 3, color: PROP.metal });
    out.push({ type: 'line', from: [at[0] - 7, at[1] - 5], to: [at[0] - 7, at[1] + 5], width: 5, color: PROP.plate });
    out.push({ type: 'line', from: [at[0] + 7, at[1] - 5], to: [at[0] + 7, at[1] + 5], width: 5, color: PROP.plate });
    return;
  }
  if (prop.kind === 'wheel') {
    out.push({ type: 'circle', at, r: 9, color: PROP.plate, stroke: PROP.plateRim });
    out.push({ type: 'circle', at, r: 2.5, color: PROP.plateRim });
    return;
  }
  if (prop.kind === 'footplate') {
    // A plate under the feet, square to the shin.
    const dx = l.ankle[0] - l.knee[0];
    const dy = l.ankle[1] - l.knee[1];
    const len = Math.hypot(dx, dy) || 1;
    const c: P = [l.ankle[0] + (dx / len) * 6, l.ankle[1] + (dy / len) * 6];
    const n: P = [-dy / len, dx / len];
    out.push({ type: 'line', from: [c[0] - n[0] * 22, c[1] - n[1] * 22], to: [c[0] + n[0] * 22, c[1] + n[1] * 22], width: 6, color: PROP.metal });
    return;
  }
  if (prop.kind === 'kettlebell') {
    out.push({ type: 'circle', at: [at[0], at[1] + 9], r: 8, color: PROP.plate, stroke: PROP.plateRim });
    return;
  }
  out.push({ type: 'circle', at, r: 4, color: PROP.metal });
}

/** Everything to draw for one moment of the movement, back to front. */
export function drawing(m: Motion, t: number, primary: MuscleGroup, secondary: MuscleGroup[]): Shape[] {
  const s = solve(m, t);
  const out: Shape[] = [];
  const front = m.view === 'front';
  out.push({ type: 'line', from: [8, GROUND + 3], to: [192, GROUND + 3], width: 2, color: '#26302B' });
  const props = m.props ?? [];
  const behind = props.filter((p) => p.kind === 'shape' || p.kind === 'rod');
  const held = props.filter((p) => p.kind !== 'shape' && p.kind !== 'rod');
  for (const p of behind) drawProp(out, p, s);

  const limbs = (l: Limbs, tone: 'near' | 'far') => {
    capsule(out, l.hip, l.knee, WIDTH.th, tone);
    capsule(out, l.knee, l.ankle, WIDTH.sh, tone);
    out.push({ type: 'line', from: l.ankle, to: l.toe, width: 7, color: tone === 'near' ? SKIN.near : SKIN.far });
  };
  const arm = (l: Limbs, tone: 'near' | 'far') => {
    capsule(out, l.shoulder, l.elbow, WIDTH.ua, tone);
    capsule(out, l.elbow, l.wrist, WIDTH.fa, tone);
    out.push({ type: 'circle', at: l.wrist, r: 4.5, color: tone === 'near' ? SKIN.near : SKIN.far });
  };
  const muscles = (l: Limbs, far: boolean, bones: (typeof MUSCLE_ON)[MuscleGroup]['bone'][]) => {
    for (const g of secondary) if (bones.includes(MUSCLE_ON[g].bone)) muscle(out, s, l, g, 'secondary', front, far);
    if (bones.includes(MUSCLE_ON[primary].bone)) muscle(out, s, l, primary, 'primary', front, far);
  };

  // Far side first, darker; then the body; then the near side.
  limbs(s.far, front ? 'near' : 'far');
  muscles(s.far, !front, ['th', 'sh']);
  if (!front) {
    arm(s.far, 'far');
    muscles(s.far, true, ['ua', 'fa']);
  }
  capsule(out, s.hip, s.shoulder, WIDTH.torso, 'near');
  capsule(out, s.shoulder, s.head, WIDTH.neck, 'near');
  out.push({ type: 'circle', at: s.head, r: BONE.head, color: SKIN.near });
  out.push({ type: 'circle', at: [s.head[0] - 3, s.head[1] - 3], r: BONE.head * 0.45, color: SKIN.light, opacity: 0.35 });
  muscles(s.near, false, ['torso', 'neck', 'hip']);
  if (front) {
    muscles(s.far, false, ['hip']);
    arm(s.far, 'near');
    muscles(s.far, false, ['ua', 'fa', 'shoulder']);
  }
  for (const p of held.filter((x) => x.kind === 'barbell')) drawProp(out, p, s);
  limbs(s.near, 'near');
  muscles(s.near, false, ['th', 'sh']);
  arm(s.near, 'near');
  muscles(s.near, false, ['ua', 'fa', 'shoulder']);
  for (const p of held.filter((x) => x.kind !== 'barbell')) {
    drawProp(out, p, s);
    if (front && !('one' in p && p.one)) drawProp(out, p, s, 'far');
  }
  return out;
}

/** Smooth back-and-forth: 0 → 1 → 0 over one cycle, pausing a moment at each end. */
export function cycle(ms: number, periodMs = 2600): number {
  const x = (ms % periodMs) / periodMs;
  const tri = x < 0.5 ? x * 2 : 2 - x * 2;
  const eased = Math.min(1, Math.max(0, (tri - 0.08) / 0.84));
  return 0.5 - Math.cos(eased * Math.PI) / 2;
}
