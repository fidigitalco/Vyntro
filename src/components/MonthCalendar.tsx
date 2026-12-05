import { Pressable, View } from 'react-native';
import { weekdayShort } from '../domain/labels';
import { weekColumn, weekdayIndex, weekdayOrder } from '../lib/dates';
import { formatDate, useT } from '../i18n';
import { colors, radius, spacing } from '../theme';
import { IconButton } from './common';
import { AppText, Row } from './ui';

export interface DayMark {
  done?: boolean;
  planned?: boolean;
  rest?: boolean;
  /** A planned past day without a finished workout. */
  missed?: boolean;
}

/** Cells are wider than tall so a 6-week month fits on screen without scrolling. */
const CELL_RATIO = 1.45;

const pad = (n: number) => String(n).padStart(2, '0');
export const dayKey = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;

/** Cells for a month grid starting on the user's first weekday; null = padding cell. */
export function monthCells(year: number, month: number): (number | null)[] {
  const first = new Date(year, month, 1);
  const lead = weekColumn(weekdayIndex(first));
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = Array.from({ length: lead }, () => null);
  for (let d = 1; d <= days; d++) cells.push(d);
  while (cells.length % 7) cells.push(null);
  return cells;
}

export function MonthCalendar({
  year,
  month,
  selected,
  today,
  marks,
  onSelect,
  onMonthChange,
}: {
  year: number;
  month: number;
  selected: string;
  today: string;
  marks: Record<string, DayMark>;
  onSelect: (day: string) => void;
  onMonthChange: (year: number, month: number) => void;
}) {
  const t = useT();
  const cells = monthCells(year, month);
  const shift = (delta: number) => {
    const d = new Date(year, month + delta, 1);
    onMonthChange(d.getFullYear(), d.getMonth());
  };
  const title = formatDate(new Date(year, month, 1), { month: 'long', year: 'numeric' });

  return (
    <View style={{ gap: spacing.xs }}>
      <Row style={{ justifyContent: 'space-between' }}>
        <IconButton icon="chevron-back" label={t('calendar.prevMonth')} onPress={() => shift(-1)} />
        <AppText variant="bodyStrong" style={{ textTransform: 'capitalize' }}>
          {title}
        </AppText>
        <IconButton icon="chevron-forward" label={t('calendar.nextMonth')} onPress={() => shift(1)} />
      </Row>

      <View style={{ flexDirection: 'row' }}>
        {weekdayOrder().map((i) => (
          <AppText key={i} variant="caption" color={colors.muted} style={{ flex: 1, textAlign: 'center' }}>
            {weekdayShort(i)}
          </AppText>
        ))}
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {cells.map((d, i) => {
          if (d === null) return <View key={`e${i}`} style={{ width: `${100 / 7}%`, aspectRatio: CELL_RATIO }} />;
          const key = dayKey(year, month, d);
          const mark = marks[key] ?? {};
          const isSel = key === selected;
          const isToday = key === today;
          const status = mark.done
            ? t('calendar.statusDone')
            : mark.missed
              ? t('calendar.statusMissed')
              : mark.rest
              ? t('calendar.statusRest')
              : mark.planned
                ? t('calendar.statusPlanned')
                : t('calendar.statusEmpty');
          return (
            <View key={key} style={{ width: `${100 / 7}%`, aspectRatio: CELL_RATIO, padding: 1.5 }}>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: isSel }}
                accessibilityLabel={t('calendar.dayA11y', {
                  date: formatDate(new Date(year, month, d), { weekday: 'long', month: 'long', day: 'numeric' }),
                  status,
                })}
                onPress={() => onSelect(key)}
                style={({ pressed }) => ({
                  flex: 1,
                  borderRadius: radius.md,
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 2,
                  backgroundColor: isSel ? colors.primary : mark.done ? colors.primaryTint : 'transparent',
                  borderWidth: isToday && !isSel ? 1 : 0,
                  borderColor: colors.primary,
                  opacity: pressed ? 0.7 : 1,
                })}
              >
                <AppText variant="label" color={isSel ? colors.onPrimary : key < today && !mark.done ? colors.muted : colors.text}>
                  {d}
                </AppText>
                <View style={{ height: 4, flexDirection: 'row', gap: 3 }}>
                  {mark.done ? <Dot filled color={isSel ? colors.onPrimary : colors.primary} /> : null}
                  {!mark.done && mark.missed ? <Dot filled color={isSel ? colors.onPrimary : colors.warning} /> : null}
                  {!mark.done && !mark.missed && mark.planned ? <Dot color={isSel ? colors.onPrimary : colors.primary} /> : null}
                  {!mark.done && mark.rest ? <Dot filled color={isSel ? colors.onPrimary : colors.muted} /> : null}
                </View>
              </Pressable>
            </View>
          );
        })}
      </View>

      <Row style={{ justifyContent: 'center', gap: spacing.md, flexWrap: 'wrap' }}>
        <Legend label={t('calendar.legendDone')}>
          <Dot filled color={colors.primary} />
        </Legend>
        <Legend label={t('calendar.legendPlanned')}>
          <Dot color={colors.primary} />
        </Legend>
        <Legend label={t('calendar.legendMissed')}>
          <Dot filled color={colors.warning} />
        </Legend>
        <Legend label={t('calendar.legendRest')}>
          <Dot filled color={colors.muted} />
        </Legend>
      </Row>
    </View>
  );
}

function Dot({ filled, color }: { filled?: boolean; color: string }) {
  return <View style={{ width: 5, height: 5, borderRadius: 3, borderWidth: 1, borderColor: color, backgroundColor: filled ? color : 'transparent' }} />;
}

function Legend({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Row style={{ gap: 6 }}>
      {children}
      <AppText variant="caption" color={colors.textSecondary}>
        {label}
      </AppText>
    </Row>
  );
}
