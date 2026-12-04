import { formatDay, translate } from '../i18n';
/** Local calendar day as YYYY-MM-DD (not UTC — a late-evening log belongs to "today"). */
export function localDay(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export const nowIso = () => new Date().toISOString();

/** 0 = Monday … 6 = Sunday. */
export function weekdayIndex(d: Date = new Date()): number {
  return (d.getDay() + 6) % 7;
}

export type WeekStart = 'mon' | 'sun';
let weekStart: WeekStart = 'mon';

/** The user's first day of the week (Profile → Settings). Weekday indexes stay Monday-based. */
export function setWeekStart(w: WeekStart): void {
  weekStart = w;
}
export const getWeekStart = (): WeekStart => weekStart;

/** Position of `weekday` (0 = Monday) in a week row that starts on the user's first day. */
export const weekColumn = (weekday: number): number => (weekStart === 'sun' ? (weekday + 1) % 7 : weekday);

/** Weekday indexes (0 = Monday) in display order. */
export const weekdayOrder = (): number[] => (weekStart === 'sun' ? [6, 0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 4, 5, 6]);

/** 00:00 local time on the first day (Monday or Sunday) of the week containing `d`. */
export function startOfWeek(d: Date = new Date()): Date {
  const s = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  s.setDate(s.getDate() - weekColumn(weekdayIndex(s)));
  return s;
}

export function greetingFor(d: Date = new Date()): string {
  const h = d.getHours();
  if (h < 5) return translate('common.greetings.evening');
  if (h < 12) return translate('common.greetings.morning');
  if (h < 18) return translate('common.greetings.afternoon');
  return translate('common.greetings.evening');
}

/** Shift a YYYY-MM-DD local day by n days. */
export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + n);
  return localDay(dt);
}

/** "Today", "Yesterday", or a short date for a YYYY-MM-DD day. */
export function dayLabel(day: string, today = localDay()): string {
  if (day === today) return translate('common.days.today');
  if (day === addDays(today, -1)) return translate('common.days.yesterday');
  return formatDay(day, { weekday: 'short', month: 'short', day: 'numeric' });
}
