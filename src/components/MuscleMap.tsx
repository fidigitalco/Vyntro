import { useId } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import type { MuscleGroup } from '../domain/models';
import { colors } from '../theme';

/**
 * A shaded body figure (front and/or back) with the worked muscles lit up:
 * the main muscle in full colour, the helping muscles lighter. Drawn in SVG,
 * so it works offline and for every exercise, custom ones included.
 */

type View3 = 'front' | 'back';

/** Muscles that are mostly seen from behind. */
const BACK_MUSCLES: readonly MuscleGroup[] = ['back', 'triceps', 'glutes', 'abductors', 'hamstrings', 'calves'];

/** The side that shows the main muscle best. */
export const bestSide = (m: MuscleGroup): View3 => (BACK_MUSCLES.includes(m) ? 'back' : 'front');

// ---- Shapes (viewBox 0 0 100 220, figure centred on x = 50). Left half only; mirrored for the right. ----

const SILHOUETTE = {
  head: <Ellipse cx={50} cy={18} rx={10} ry={12} />,
  neck: <Rect x={45} y={27} width={10} height={10} rx={3} />,
  half: (
    <>
      {/* torso */}
      <Path d="M50 36 L30 38 Q22 40 21 50 L24 70 Q30 90 33 106 L50 108 Z" />
      {/* upper arm, forearm, hand */}
      <Ellipse cx={18} cy={62} rx={7} ry={19} />
      <Ellipse cx={14} cy={97} rx={5.5} ry={17} />
      <Circle cx={12.5} cy={119} r={4.5} />
      {/* hip, thigh, shin, foot */}
      <Path d="M33 104 L50 106 L50 124 L31 124 Z" />
      <Ellipse cx={40} cy={146} rx={10.5} ry={27} />
      <Ellipse cx={39.5} cy={191} rx={7} ry={21} />
      <Ellipse cx={39} cy={214} rx={6} ry={4} />
    </>
  ),
};

/** Muscle overlays per side (left half; mirrored). */
const MUSCLES: Record<View3, Partial<Record<MuscleGroup, React.ReactElement>>> = {
  front: {
    shoulders: <Ellipse cx={25} cy={45} rx={7.5} ry={7} />,
    chest: <Path d="M49 44 Q37 41 30 49 Q30 61 41 64 Q48 63 49 57 Z" />,
    neck: <Rect x={45.5} y={28} width={4.5} height={9} rx={2} />,
    biceps: <Ellipse cx={18.5} cy={63} rx={5} ry={12} />,
    forearms: <Ellipse cx={14} cy={94} rx={4.5} ry={12} />,
    core: <Path d="M49 67 L40 67 Q37 84 40 102 L49 103 Z M37 70 Q33 84 36 98 L38 98 Q36 84 39 70 Z" />,
    quads: <Ellipse cx={40.5} cy={142} rx={8.5} ry={22} />,
    // Inner thigh, drawn over the quads.
    adductors: <Path d="M49 120 Q43 122 44 136 Q46 148 49 150 Z" />,
    calves: <Ellipse cx={38.5} cy={188} rx={4.5} ry={13} />,
  },
  back: {
    shoulders: <Ellipse cx={25} cy={45} rx={7.5} ry={7} />,
    neck: <Rect x={45.5} y={28} width={4.5} height={9} rx={2} />,
    back: <Path d="M50 32 L50 98 L44 92 Q34 80 31 56 Q36 46 40 42 Z" />,
    triceps: <Ellipse cx={18.5} cy={62} rx={5.5} ry={13} />,
    glutes: <Ellipse cx={42} cy={115} rx={8.5} ry={9} />,
    // Outer hip (gluteus medius), drawn over the glutes.
    abductors: <Ellipse cx={34.5} cy={110} rx={3.8} ry={8} />,
    forearms: <Ellipse cx={14} cy={96} rx={4.5} ry={12} />,
    hamstrings: <Ellipse cx={40.5} cy={148} rx={8} ry={20} />,
    calves: <Ellipse cx={39.5} cy={186} rx={6} ry={14} />,
  },
};

function Figure({ side, primary, secondary, id }: { side: View3; primary: MuscleGroup; secondary: readonly MuscleGroup[]; id: string }) {
  const muscles = MUSCLES[side];
  const fillFor = (m: MuscleGroup) => (m === primary ? `url(#${id}-hot)` : secondary.includes(m) ? `url(#${id}-warm)` : `url(#${id}-idle)`);
  const half = (
    <>
      <G fill={`url(#${id}-skin)`}>{SILHOUETTE.half}</G>
      {(Object.keys(muscles) as MuscleGroup[]).map((m) => (
        <G key={m} fill={fillFor(m)}>
          {muscles[m]}
        </G>
      ))}
    </>
  );
  return (
    <>
      <G fill={`url(#${id}-skin)`}>
        {SILHOUETTE.head}
        {SILHOUETTE.neck}
      </G>
      {half}
      <G transform="translate(100 0) scale(-1 1)">{half}</G>
    </>
  );
}

/** Soft radial light from the top-left gives the flat shapes some depth. */
function Gradients({ id }: { id: string }) {
  const grad = (name: string, light: string, dark: string, opacity = 1) => (
    <RadialGradient id={`${id}-${name}`} cx="35%" cy="30%" r="80%">
      <Stop offset="0" stopColor={light} stopOpacity={opacity} />
      <Stop offset="1" stopColor={dark} stopOpacity={opacity} />
    </RadialGradient>
  );
  return (
    <Defs>
      {grad('skin', '#2c3833', '#141c19')}
      {grad('idle', '#3b4a44', '#202b27')}
      {grad('hot', '#7cf0b5', colors.primary)}
      {grad('warm', '#7cf0b5', colors.primary, 0.42)}
    </Defs>
  );
}

export function MuscleMap({
  primary,
  secondary = [],
  sides = 'both',
  height = 160,
}: {
  primary: MuscleGroup;
  secondary?: readonly MuscleGroup[];
  /** 'best': only the side that shows the main muscle (for small thumbnails). */
  sides?: 'both' | 'best';
  height?: number;
}) {
  // Unique gradient ids per drawing (several maps can be on one screen).
  const id = `mm${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const list: View3[] = sides === 'both' ? ['front', 'back'] : [bestSide(primary)];
  const width = (height / 220) * 100 * list.length + (list.length - 1) * (height * 0.06);
  return (
    <View accessible={false} importantForAccessibility="no-hide-descendants" style={{ flexDirection: 'row', gap: height * 0.06, width }}>
      {list.map((side) => (
        <Svg key={side} width={(height / 220) * 100} height={height} viewBox="0 0 100 220">
          <Gradients id={`${id}${side}`} />
          <Figure side={side} primary={primary} secondary={secondary} id={`${id}${side}`} />
        </Svg>
      ))}
    </View>
  );
}
