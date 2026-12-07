import { useEffect, useMemo, useState } from 'react';
import { AccessibilityInfo, View } from 'react-native';
import Svg, { Circle, Line, Polygon } from 'react-native-svg';
import type { Exercise } from '../domain/models';
import { motionFor } from './motion/motions';
import { cycle, drawing, type Shape } from './motion/rig';

type Props = {
  exercise: Pick<Exercise, 'id' | 'primaryMuscle' | 'secondaryMuscles' | 'equipment'> & { loadType?: Exercise['loadType'] };
  /** Width and height in points. */
  size: number;
  /** Play the movement; otherwise show the end position. */
  animate?: boolean;
  accessibilityLabel?: string;
};

/** Frames per second for the movement; plenty for a smooth figure and light on the battery. */
const FPS = 30;

/**
 * A shaded figure doing the exercise: it moves between the start and end position
 * and the worked muscles glow (main muscle orange, helpers lighter). Drawn in SVG,
 * so it works offline for every exercise, including ones you wrote yourself.
 */
export function ExerciseMotion({ exercise, size, animate = false, accessibilityLabel }: Props) {
  const motion = useMemo(() => motionFor(exercise), [exercise]);
  const [t, setT] = useState(1);
  // Unknown until the system answers: don't start moving before we know motion is welcome.
  const [reduceMotion, setReduceMotion] = useState<boolean | null>(null);

  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((v) => alive && setReduceMotion(v))
      .catch(() => {});
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => {
      alive = false;
      sub.remove();
    };
  }, []);

  const playing = animate && reduceMotion === false;
  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let last = 0;
    const start = Date.now();
    const tick = () => {
      const now = Date.now();
      if (now - last >= 1000 / FPS) {
        last = now;
        setT(cycle(now - start));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  // Not playing: show the end position, where the worked muscle is fully contracted.
  const shapes = drawing(motion, playing ? t : 1, exercise.primaryMuscle, exercise.secondaryMuscles);
  return (
    <View
      style={{ width: size, height: size }}
      accessible={!!accessibilityLabel}
      accessibilityRole={accessibilityLabel ? 'image' : undefined}
      accessibilityLabel={accessibilityLabel}
      importantForAccessibility={accessibilityLabel ? 'yes' : 'no-hide-descendants'}
    >
      <Svg width={size} height={size} viewBox="0 0 200 200">
        {shapes.map((s, i) => (
          <ShapeView key={i} s={s} />
        ))}
      </Svg>
    </View>
  );
}

function ShapeView({ s }: { s: Shape }) {
  if (s.type === 'line') {
    return <Line x1={s.from[0]} y1={s.from[1]} x2={s.to[0]} y2={s.to[1]} stroke={s.color} strokeWidth={s.width} strokeLinecap="round" opacity={s.opacity ?? 1} />;
  }
  if (s.type === 'circle') {
    return <Circle cx={s.at[0]} cy={s.at[1]} r={s.r} fill={s.color} stroke={s.stroke} strokeWidth={s.stroke ? 2 : 0} opacity={s.opacity ?? 1} />;
  }
  return <Polygon points={s.points.map((p) => p.join(',')).join(' ')} fill={s.color} opacity={s.opacity ?? 1} />;
}
