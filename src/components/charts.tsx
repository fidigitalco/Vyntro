import { useState } from 'react';
import { View, type LayoutChangeEvent } from 'react-native';
import Svg, { Circle, G, Line, Polyline, Rect, Text as SvgText } from 'react-native-svg';
import { formatDate, useT } from '../i18n';
import { colors, spacing } from '../theme';
import { AppText } from './ui';

/**
 * Deliberately simple charts: real data only, readable labels, and an
 * explicit "not enough data" state instead of drawing a misleading line.
 */

export interface Point {
  /** Epoch ms. */
  x: number;
  y: number;
}

const fmtDate = (ms: number) => formatDate(ms, { month: 'short', day: 'numeric' });

function useWidth() {
  const [w, setW] = useState(0);
  return {
    width: w,
    onLayout: (e: LayoutChangeEvent) => setW(e.nativeEvent.layout.width),
  };
}

export function LineChart({
  points,
  height = 180,
  unit = '',
  minPoints = 3,
  accessibilityLabel,
  emptyText,
}: {
  points: Point[];
  height?: number;
  unit?: string;
  minPoints?: number;
  accessibilityLabel: string;
  emptyText?: string;
}) {
  const t = useT();
  const { width, onLayout } = useWidth();
  if (points.length < minPoints) {
    return (
      <View style={{ height: 80, justifyContent: 'center' }}>
        <AppText variant="caption" color={colors.muted} style={{ textAlign: 'center' }}>
          {emptyText ?? t('common.chart.notEnoughData')}
        </AppText>
      </View>
    );
  }
  const padL = 44;
  const padR = 12;
  const padT = 12;
  const padB = 24;
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  let minY = Math.min(...ys);
  let maxY = Math.max(...ys);
  if (maxY - minY < 1e-6) {
    minY -= 1;
    maxY += 1;
  }
  const yPad = (maxY - minY) * 0.1;
  minY -= yPad;
  maxY += yPad;
  const plotW = Math.max(1, width - padL - padR);
  const plotH = height - padT - padB;
  const sx = (x: number) => padL + (maxX === minX ? plotW / 2 : ((x - minX) / (maxX - minX)) * plotW);
  const sy = (y: number) => padT + plotH - ((y - minY) / (maxY - minY)) * plotH;
  const ticks = [minY + yPad, (minY + maxY) / 2, maxY - yPad];
  const first = points[0];
  const last = points[points.length - 1];

  return (
    <View
      onLayout={onLayout}
      accessible
      accessibilityLabel={t('common.chart.trendSummary', {
        label: accessibilityLabel,
        from: `${first.y.toFixed(1)}${unit}`,
        fromDate: fmtDate(first.x),
        to: `${last.y.toFixed(1)}${unit}`,
        toDate: fmtDate(last.x),
        count: points.length,
      })}
    >
      {width > 0 ? (
        <Svg width={width} height={height}>
          {ticks.map((t, i) => (
            <Line key={i} x1={padL} x2={width - padR} y1={sy(t)} y2={sy(t)} stroke={colors.divider} strokeWidth={1} />
          ))}
          {ticks.map((t, i) => (
            <SvgText key={`l${i}`} x={padL - 6} y={sy(t) + 4} fill={colors.textSecondary} fontSize={11} textAnchor="end">
              {t.toFixed(t >= 100 ? 0 : 1)}
            </SvgText>
          ))}
          <Polyline
            points={points.map((p) => `${sx(p.x)},${sy(p.y)}`).join(' ')}
            fill="none"
            stroke={colors.primary}
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
          {points.map((p, i) => (
            <Circle key={i} cx={sx(p.x)} cy={sy(p.y)} r={points.length > 40 ? 0 : 3} fill={colors.primary} />
          ))}
          <SvgText x={padL} y={height - 6} fill={colors.textSecondary} fontSize={11}>
            {fmtDate(minX)}
          </SvgText>
          <SvgText x={width - padR} y={height - 6} fill={colors.textSecondary} fontSize={11} textAnchor="end">
            {fmtDate(maxX)}
          </SvgText>
        </Svg>
      ) : (
        <View style={{ height }} />
      )}
    </View>
  );
}

export interface Bar {
  label: string;
  value: number;
  color?: string;
}

/** Vertical bars with value labels (e.g. workouts per week). */
export function BarChart({ bars, height = 150, accessibilityLabel }: { bars: Bar[]; height?: number; accessibilityLabel: string }) {
  const { width, onLayout } = useWidth();
  const max = Math.max(1, ...bars.map((b) => b.value));
  const padB = 20;
  const padT = 16;
  const plotH = height - padB - padT;
  const slot = bars.length ? width / bars.length : 0;
  const bw = Math.min(28, slot * 0.6);
  return (
    <View
      onLayout={onLayout}
      accessible
      accessibilityLabel={`${accessibilityLabel}. ${bars.map((b) => `${b.label}: ${b.value}`).join(', ')}`}
    >
      {width > 0 ? (
        <Svg width={width} height={height}>
          {bars.map((b, i) => {
            const h = (b.value / max) * plotH;
            const x = i * slot + (slot - bw) / 2;
            return (
              <G key={i}>
                <Rect
                  x={x}
                  y={padT + plotH - h}
                  width={bw}
                  height={Math.max(h, b.value > 0 ? 2 : 0)}
                  rx={4}
                  fill={b.color ?? colors.secondary}
                />
                {b.value > 0 ? (
                  <SvgText x={x + bw / 2} y={padT + plotH - h - 4} fill={colors.text} fontSize={11} textAnchor="middle">
                    {Number.isInteger(b.value) ? b.value : b.value.toFixed(1)}
                  </SvgText>
                ) : null}
                <SvgText x={x + bw / 2} y={height - 4} fill={colors.textSecondary} fontSize={10} textAnchor="middle">
                  {b.label}
                </SvgText>
              </G>
            );
          })}
        </Svg>
      ) : (
        <View style={{ height }} />
      )}
    </View>
  );
}

/** Horizontal bar rows — readable for many categories (muscle groups). */
export function HBarRow({
  label,
  value,
  max,
  valueLabel,
  color = colors.secondary,
  band,
}: {
  label: string;
  value: number;
  max: number;
  valueLabel: string;
  color?: string;
  /** Optional guidance band [low, high] drawn behind the bar. */
  band?: [number, number];
}) {
  const pct = (v: number) => `${Math.min(100, (v / Math.max(1, max)) * 100)}%` as const;
  return (
    <View style={{ gap: 4 }} accessible accessibilityLabel={`${label}: ${valueLabel}`}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <AppText variant="label">{label}</AppText>
        <AppText variant="label" color={colors.textSecondary}>
          {valueLabel}
        </AppText>
      </View>
      <View
        style={{
          height: 10,
          borderRadius: 5,
          backgroundColor: colors.elevated,
          overflow: 'hidden',
        }}
      >
        {band ? (
          <View
            style={{
              position: 'absolute',
              left: pct(band[0]),
              width: `${Math.max(0, Math.min(100, ((band[1] - band[0]) / Math.max(1, max)) * 100))}%`,
              top: 0,
              bottom: 0,
              backgroundColor: 'rgba(139,169,149,0.18)',
            }}
          />
        ) : null}
        <View
          style={{
            width: pct(value),
            height: '100%',
            borderRadius: 5,
            backgroundColor: color,
          }}
        />
      </View>
    </View>
  );
}

export function ChartLegend({ items }: { items: { color: string; label: string }[] }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.md,
        marginTop: spacing.sm,
      }}
    >
      {items.map((i) => (
        <View key={i.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <View
            style={{
              width: 10,
              height: 10,
              borderRadius: 2,
              backgroundColor: i.color,
            }}
          />
          <AppText variant="caption" color={colors.textSecondary}>
            {i.label}
          </AppText>
        </View>
      ))}
    </View>
  );
}
