export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export type DayPeriod = 'AM' | 'PM';

export const DEFAULT_MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** Sunday first, like `Date#getDay`. */
export const DEFAULT_DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const MS_PER_DAY = 86400000;

export const isValidDate = (date: unknown): date is Date => date instanceof Date && !Number.isNaN(date.getTime());

export const startOfDay = (date: Date): Date => new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const isLeapYear = (year: number): boolean => (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

/** Number of days of a month, `month` is zero based (`0` is January). Months outside of 0-11 roll over into the next/previous year. */
export const getDaysInMonth = (year: number, month: number): number => {
  const normalizedYear = year + Math.floor(month / 12);
  const normalizedMonth = ((month % 12) + 12) % 12;
  if (normalizedMonth === 1) {
    return isLeapYear(normalizedYear) ? 29 : 28;
  }
  return [3, 5, 8, 10].includes(normalizedMonth) ? 30 : 31;
};

export const isSameDay = (a?: Date | null, b?: Date | null): boolean =>
  !!a &&
  !!b &&
  isValidDate(a) &&
  isValidDate(b) &&
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

export const isSameMonth = (a?: Date | null, b?: Date | null): boolean =>
  !!a && !!b && isValidDate(a) && isValidDate(b) && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();

/** Adds months keeping the day of the month, which is reduced when the target month is shorter (Jan 31 + 1 month = Feb 28/29). */
export const addMonths = (date: Date, amount: number): Date => {
  const target = new Date(date.getFullYear(), date.getMonth() + amount, 1);
  const day = Math.min(date.getDate(), getDaysInMonth(target.getFullYear(), target.getMonth()));
  return new Date(target.getFullYear(), target.getMonth(), day, date.getHours(), date.getMinutes(), date.getSeconds());
};

export const addDays = (date: Date, amount: number): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);

/** Whole days between two dates ignoring the time of the day (positive when `b` is after `a`). */
export const differenceInDays = (a: Date, b: Date): number =>
  Math.round(
    (Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / MS_PER_DAY,
  );

/**
 * Returns a valid `{ minimumDate, maximumDate }` range. Invalid dates are dropped and
 * the bounds are swapped when the minimum is after the maximum.
 */
export const normalizeDateRange = (minimumDate?: Date | null, maximumDate?: Date | null) => {
  const min = isValidDate(minimumDate) ? minimumDate : undefined;
  const max = isValidDate(maximumDate) ? maximumDate : undefined;

  if (min && max && startOfDay(min).getTime() > startOfDay(max).getTime()) {
    return { minimumDate: max, maximumDate: min };
  }
  return { minimumDate: min, maximumDate: max };
};

/** Whether a day is before `minimumDate` or after `maximumDate` (compared by day, the time is ignored). */
export const isDateDisabled = (date: Date, minimumDate?: Date | null, maximumDate?: Date | null): boolean => {
  const range = normalizeDateRange(minimumDate, maximumDate);
  const day = startOfDay(date).getTime();

  return (
    (!!range.minimumDate && day < startOfDay(range.minimumDate).getTime()) ||
    (!!range.maximumDate && day > startOfDay(range.maximumDate).getTime())
  );
};

/** Moves a date into the `[minimumDate, maximumDate]` range. The time of the day is kept unless the date is moved to a bound. */
export const clampDate = (date: Date, minimumDate?: Date | null, maximumDate?: Date | null): Date => {
  const range = normalizeDateRange(minimumDate, maximumDate);

  if (range.minimumDate && startOfDay(date).getTime() < startOfDay(range.minimumDate).getTime()) {
    return new Date(range.minimumDate);
  }
  if (range.maximumDate && startOfDay(date).getTime() > startOfDay(range.maximumDate).getTime()) {
    return new Date(range.maximumDate);
  }
  return date;
};

/**
 * Builds the weeks of a month. Every week has 7 entries, days of the previous and next month are `null`.
 * `month` is zero based and `firstDayOfWeek` is `0` for Sunday ... `6` for Saturday.
 */
export const getMonthMatrix = (year: number, month: number, firstDayOfWeek: number = 0): (Date | null)[][] => {
  const firstWeekday = ((firstDayOfWeek % 7) + 7) % 7;
  const daysInMonth = getDaysInMonth(year, month);
  const offset = (new Date(year, month, 1).getDay() - firstWeekday + 7) % 7;
  const cells: (Date | null)[] = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1)),
  ];

  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  return Array.from({ length: cells.length / 7 }, (_, week) => cells.slice(week * 7, week * 7 + 7));
};

/** Rotates the 7 day names so that `firstDayOfWeek` comes first. */
export const getWeekdayNames = (firstDayOfWeek: number = 0, dayNames: string[] = DEFAULT_DAY_NAMES): string[] => {
  const names = dayNames.length === 7 ? dayNames : DEFAULT_DAY_NAMES;
  const start = ((firstDayOfWeek % 7) + 7) % 7;
  return [...names.slice(start), ...names.slice(0, start)];
};

const firstChars = (text: string, count: number) => Array.from(text).slice(0, count).join('');

export const padZero = (value: number, length = 2): string => String(Math.abs(value)).padStart(length, '0');

export interface FormatDateOptions {
  /** 12 month names starting with January. */
  monthNames?: string[];
  /** 7 day names starting with Sunday. */
  dayNames?: string[];
}

/**
 * Formats a date without `Intl`. Tokens: `YYYY`, `MMMM` (month name), `MMM` (first 3 letters), `MM`, `M`,
 * `dddd` (day name), `ddd` (first 3 letters), `DD`, `D`. Returns an empty string for an invalid date.
 */
export const formatDate = (date: Date, pattern = 'MMM D, YYYY', { monthNames, dayNames }: FormatDateOptions = {}): string => {
  if (!isValidDate(date)) {
    return '';
  }

  const months = monthNames?.length === 12 ? monthNames : DEFAULT_MONTH_NAMES;
  const days = dayNames?.length === 7 ? dayNames : DEFAULT_DAY_NAMES;
  const tokens: Record<string, string> = {
    YYYY: padZero(date.getFullYear(), 4),
    MMMM: months[date.getMonth()],
    MMM: firstChars(months[date.getMonth()], 3),
    MM: padZero(date.getMonth() + 1),
    M: String(date.getMonth() + 1),
    dddd: days[date.getDay()],
    ddd: firstChars(days[date.getDay()], 3),
    DD: padZero(date.getDate()),
    D: String(date.getDate()),
  };

  return pattern.replace(/YYYY|MMMM|MMM|MM|M|dddd|ddd|DD|D/g, token => tokens[token]);
};

/** Wraps a value into `[0, size)`: `wrapValue(-1, 24)` is `23` and `wrapValue(24, 24)` is `0`. */
export const wrapValue = (value: number, size: number): number => ((value % size) + size) % size;

/** Converts a 24 hour value (0-23) into a 12 hour value (1-12) and its period. */
export const to12Hour = (hour24: number): { hour: number; period: DayPeriod } => {
  const hour = wrapValue(hour24, 24);
  return { hour: hour % 12 === 0 ? 12 : hour % 12, period: hour >= 12 ? 'PM' : 'AM' };
};

/** Converts a 12 hour value (1-12, `12` is midnight/noon) and its period into a 24 hour value. */
export const to24Hour = (hour12: number, period: DayPeriod): number => {
  const base = wrapValue(hour12, 12);
  return period === 'PM' ? base + 12 : base;
};

/** Minutes offered for a `minuteInterval`. Intervals that are not between 1 and 60 fall back to 1. */
export const getMinuteOptions = (minuteInterval: number = 1): number[] => {
  const interval = Number.isInteger(minuteInterval) && minuteInterval >= 1 && minuteInterval <= 60 ? minuteInterval : 1;
  return Array.from({ length: Math.ceil(60 / interval) }, (_, i) => i * interval);
};

/** Snaps a minute to the nearest multiple of the interval (without reaching 60). */
export const snapMinute = (minute: number, minuteInterval: number = 1): number => {
  const options = getMinuteOptions(minuteInterval);
  const interval = options.length > 1 ? options[1] : 60;
  const snapped = Math.round(wrapValue(minute, 60) / interval) * interval;
  return snapped >= 60 ? options[options.length - 1] : snapped;
};

/** Moves a time by `deltaMinutes` wrapping around midnight (`23:59` + 1 = `00:00`). */
export const addMinutesToTime = (hour: number, minute: number, deltaMinutes: number) => {
  const total = wrapValue(hour * 60 + minute + deltaMinutes, 24 * 60);
  return { hour: Math.floor(total / 60), minute: total % 60 };
};

/**
 * Moves the hour by `delta` wrapping around. With a 12 hour clock only the hour changes (`11` + 1 = `12`, `12` + 1 = `1`)
 * and the period (AM/PM) is kept, with a 24 hour clock `23` + 1 = `0`.
 */
export const stepHour = (hour24: number, delta: number, is24Hour: boolean): number => {
  if (is24Hour) {
    return wrapValue(hour24 + delta, 24);
  }
  const { hour, period } = to12Hour(hour24);
  return to24Hour(wrapValue(hour - 1 + delta, 12) + 1, period);
};

/** Moves a minute to the next (or previous) option of the `minuteInterval` wrapping around (`55` + 1 step of 5 = `0`). */
export const stepMinute = (minute: number, delta: number, minuteInterval: number = 1): number => {
  const options = getMinuteOptions(minuteInterval);
  const index = options.indexOf(snapMinute(minute, minuteInterval));
  return options[wrapValue(index + delta, options.length)];
};

/** Returns a copy of `base` (or today) with the given time, seconds and milliseconds are reset. */
export const setTime = (base: Date | undefined | null, hour: number, minute: number): Date => {
  const date = isValidDate(base) ? new Date(base) : new Date();
  date.setHours(wrapValue(hour, 24), wrapValue(minute, 60), 0, 0);
  return date;
};

export interface FormatTimeOptions {
  is24Hour?: boolean;
  amLabel?: string;
  pmLabel?: string;
}

export const formatTime = (date: Date, { is24Hour = false, amLabel = 'AM', pmLabel = 'PM' }: FormatTimeOptions = {}): string => {
  if (!isValidDate(date)) {
    return '';
  }
  if (is24Hour) {
    return `${padZero(date.getHours())}:${padZero(date.getMinutes())}`;
  }
  const { hour, period } = to12Hour(date.getHours());
  return `${hour}:${padZero(date.getMinutes())} ${period === 'AM' ? amLabel : pmLabel}`;
};
