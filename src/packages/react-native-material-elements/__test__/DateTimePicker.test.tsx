import React, { createRef } from 'react';
import { StyleSheet, View, I18nManager } from 'react-native';
import {
  DatePicker,
  DatePickerModal,
  TimePicker,
  addMinutesToTime,
  addMonths,
  clampDate,
  formatDate,
  formatTime,
  getDaysInMonth,
  getMinuteOptions,
  getMonthMatrix,
  getWeekdayNames,
  isDateDisabled,
  isLeapYear,
  isSameDay,
  isSameMonth,
  isValidDate,
  normalizeDateRange,
  snapMinute,
  stepHour,
  stepMinute,
  to12Hour,
  to24Hour,
} from '../src';
import { addDays, differenceInDays, padZero, setTime, startOfDay, wrapValue } from '../src/components/DateTimePicker/utils';
import { act, fireEvent, render } from './test-utils';

const setRTL = (isRTL: boolean) => Object.defineProperty(I18nManager, 'isRTL', { get: () => isRTL, configurable: true });
const style = (element: any) => StyleSheet.flatten(element.props.style);
const d = (year: number, month: number, day: number, hour = 0, minute = 0, second = 0) =>
  new Date(year, month, day, hour, minute, second);
const dateString = (date: Date) => formatDate(date, 'YYYY-MM-DD');

describe('date helpers', () => {
  it('detects leap years', () => {
    expect([2000, 2024, 2400].every(isLeapYear)).toBe(true);
    expect([1900, 2023, 2100].some(isLeapYear)).toBe(false);
  });

  it('returns the number of days of a month', () => {
    expect(getDaysInMonth(2024, 1)).toBe(29);
    expect(getDaysInMonth(2023, 1)).toBe(28);
    expect(getDaysInMonth(2100, 1)).toBe(28);
    expect([0, 2, 4, 6, 7, 9, 11].map(month => getDaysInMonth(2023, month))).toEqual([31, 31, 31, 31, 31, 31, 31]);
    expect([3, 5, 8, 10].map(month => getDaysInMonth(2023, month))).toEqual([30, 30, 30, 30]);
  });

  it('rolls months outside of 0-11 over into the next or previous year', () => {
    expect(getDaysInMonth(2023, 13)).toBe(29);
    expect(getDaysInMonth(2024, -11)).toBe(28);
    expect(getDaysInMonth(2024, 12)).toBe(31);
    expect(getDaysInMonth(2024, -1)).toBe(31);
  });

  it('validates dates', () => {
    expect(isValidDate(new Date())).toBe(true);
    expect(isValidDate(new Date('nope'))).toBe(false);
    expect(isValidDate('2024-01-01')).toBe(false);
    expect(isValidDate(null)).toBe(false);
  });

  it('compares days and months ignoring the time and invalid values', () => {
    expect(isSameDay(d(2024, 0, 1, 1), d(2024, 0, 1, 23))).toBe(true);
    expect(isSameDay(d(2024, 0, 1), d(2024, 0, 2))).toBe(false);
    expect(isSameDay(d(2024, 0, 1), d(2025, 0, 1))).toBe(false);
    expect(isSameDay(d(2024, 0, 1), null)).toBe(false);
    expect(isSameDay(undefined, undefined)).toBe(false);
    expect(isSameDay(new Date('x'), new Date('x'))).toBe(false);
    expect(isSameMonth(d(2024, 0, 1), d(2024, 0, 31))).toBe(true);
    expect(isSameMonth(d(2024, 0, 1), d(2023, 0, 1))).toBe(false);
    expect(isSameMonth(d(2024, 0, 1), new Date('x'))).toBe(false);
  });

  it('adds months and keeps the day inside the target month', () => {
    expect(dateString(addMonths(d(2024, 0, 31), 1))).toBe('2024-02-29');
    expect(dateString(addMonths(d(2023, 0, 31), 1))).toBe('2023-02-28');
    expect(dateString(addMonths(d(2024, 11, 15), 1))).toBe('2025-01-15');
    expect(dateString(addMonths(d(2024, 0, 15), -1))).toBe('2023-12-15');
    expect(dateString(addMonths(d(2024, 2, 31), -13))).toBe('2023-02-28');
    expect(addMonths(d(2024, 0, 15, 10, 20, 30), 2).getHours()).toBe(10);
  });

  it('adds days and counts whole days between dates', () => {
    expect(dateString(addDays(d(2024, 1, 28), 2))).toBe('2024-03-01');
    expect(dateString(addDays(d(2024, 0, 1), -1))).toBe('2023-12-31');
    expect(differenceInDays(d(2024, 0, 1, 23), d(2024, 0, 3, 1))).toBe(2);
    expect(differenceInDays(d(2024, 0, 3), d(2024, 0, 1))).toBe(-2);
    expect(differenceInDays(d(2024, 2, 9), d(2024, 2, 11))).toBe(2);
    expect(startOfDay(d(2024, 0, 3, 14, 5)).getHours()).toBe(0);
  });

  describe('ranges', () => {
    it('keeps a valid range, drops invalid dates and swaps a reversed range', () => {
      const min = d(2024, 0, 1);
      const max = d(2024, 0, 31);
      expect(normalizeDateRange(min, max)).toEqual({ minimumDate: min, maximumDate: max });
      expect(normalizeDateRange(max, min)).toEqual({ minimumDate: min, maximumDate: max });
      expect(normalizeDateRange(new Date('x'), max)).toEqual({ minimumDate: undefined, maximumDate: max });
      expect(normalizeDateRange(null, undefined)).toEqual({ minimumDate: undefined, maximumDate: undefined });
    });

    it('disables the days outside of the range ignoring the time of the day', () => {
      const min = d(2024, 0, 10, 15);
      const max = d(2024, 0, 20, 8);
      expect(isDateDisabled(d(2024, 0, 9, 23), min, max)).toBe(true);
      expect(isDateDisabled(d(2024, 0, 10, 0), min, max)).toBe(false);
      expect(isDateDisabled(d(2024, 0, 20, 23), min, max)).toBe(false);
      expect(isDateDisabled(d(2024, 0, 21), min, max)).toBe(true);
      expect(isDateDisabled(d(2030, 0, 1))).toBe(false);
      expect(isDateDisabled(d(2024, 0, 5), min)).toBe(true);
      expect(isDateDisabled(d(2024, 0, 25), undefined, max)).toBe(true);
    });

    it('treats a minimum after the maximum as a swapped range', () => {
      expect(isDateDisabled(d(2024, 0, 15), d(2024, 0, 20), d(2024, 0, 10))).toBe(false);
      expect(isDateDisabled(d(2024, 0, 25), d(2024, 0, 20), d(2024, 0, 10))).toBe(true);
    });

    it('clamps a date into the range', () => {
      const min = d(2024, 0, 10);
      const max = d(2024, 0, 20);
      const inside = d(2024, 0, 15, 9);
      expect(clampDate(inside, min, max)).toBe(inside);
      expect(clampDate(d(2024, 0, 1), min, max)).toEqual(min);
      expect(clampDate(d(2024, 0, 30), min, max)).toEqual(max);
      expect(clampDate(d(2024, 0, 30), min)).toEqual(d(2024, 0, 30));
      expect(clampDate(d(2024, 0, 30), max, min)).toEqual(max);
    });
  });

  describe('getMonthMatrix', () => {
    const flat = (matrix: (Date | null)[][]) => matrix.flat();
    const days = (matrix: (Date | null)[][]) => flat(matrix).filter(Boolean) as Date[];

    it('builds 7 day weeks starting on Sunday by default', () => {
      const matrix = getMonthMatrix(2024, 1);

      expect(matrix.every(week => week.length === 7)).toBe(true);
      // February 1st 2024 is a Thursday
      expect(matrix[0].slice(0, 4)).toEqual([null, null, null, null]);
      expect(dateString(matrix[0][4] as Date)).toBe('2024-02-01');
      expect(days(matrix)).toHaveLength(29);
      expect(matrix).toHaveLength(5);
    });

    it('has 28 days in a non leap February and fits 4 weeks when it starts on the first weekday', () => {
      // February 1st 2026 is a Sunday
      const matrix = getMonthMatrix(2026, 1, 0);
      expect(matrix).toHaveLength(4);
      expect(flat(matrix).every(Boolean)).toBe(true);
      expect(days(getMonthMatrix(2023, 1))).toHaveLength(28);
    });

    it('moves the first column with firstDayOfWeek', () => {
      const monday = getMonthMatrix(2026, 1, 1);
      expect(monday[0].slice(0, 6).every(cell => cell === null)).toBe(true);
      expect(dateString(monday[0][6] as Date)).toBe('2026-02-01');
      expect(monday).toHaveLength(5);

      const saturday = getMonthMatrix(2024, 1, 6);
      // Thursday is the 6th column when the week starts on Saturday
      expect(dateString(saturday[0][5] as Date)).toBe('2024-02-01');
    });

    it('needs 6 weeks for a month that spans them', () => {
      // August 1st 2026 is a Saturday
      expect(getMonthMatrix(2026, 7, 0)).toHaveLength(6);
      expect(getMonthMatrix(2026, 7, 6)).toHaveLength(5);
    });

    it('normalizes a firstDayOfWeek outside of 0-6', () => {
      expect(getMonthMatrix(2024, 1, 8)).toEqual(getMonthMatrix(2024, 1, 1));
      expect(getMonthMatrix(2024, 1, -1)).toEqual(getMonthMatrix(2024, 1, 6));
    });

    it('lists the days of the month in order across the year boundary', () => {
      const december = days(getMonthMatrix(2024, 11));
      expect(december.map(date => date.getDate())).toEqual(Array.from({ length: 31 }, (_, i) => i + 1));
      expect(december.every(date => date.getMonth() === 11)).toBe(true);
    });
  });

  it('rotates the weekday names', () => {
    expect(getWeekdayNames()[0]).toBe('Sunday');
    expect(getWeekdayNames(1).slice(0, 2)).toEqual(['Monday', 'Tuesday']);
    expect(getWeekdayNames(1)[6]).toBe('Sunday');
    expect(getWeekdayNames(-1)[0]).toBe('Saturday');
    expect(getWeekdayNames(0, ['a', 'b', 'c', 'd', 'e', 'f', 'g'])[1]).toBe('b');
    expect(getWeekdayNames(0, ['a', 'b'])[0]).toBe('Sunday');
  });

  describe('formatDate', () => {
    const date = d(2024, 1, 5);

    it('replaces the tokens', () => {
      expect(formatDate(date)).toBe('Feb 5, 2024');
      expect(formatDate(date, 'YYYY-MM-DD')).toBe('2024-02-05');
      expect(formatDate(date, 'D/M/YYYY')).toBe('5/2/2024');
      expect(formatDate(date, 'dddd, MMMM DD')).toBe('Monday, February 05');
      expect(formatDate(date, 'ddd MMM')).toBe('Mon Feb');
    });

    it('uses custom month and day names and ignores lists of the wrong size', () => {
      const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
      const dayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
      expect(formatDate(date, 'dddd, D MMMM', { monthNames, dayNames })).toBe('Lunes, 5 Feb');
      expect(formatDate(d(2024, 0, 5), 'ddd D MMM', { monthNames, dayNames })).toBe('Vie 5 Ene');
      expect(formatDate(date, 'MMMM', { monthNames: ['x'] })).toBe('February');
    });

    it('pads the year and returns an empty string for an invalid date', () => {
      expect(formatDate(new Date(2024, 1, 5), 'YYYY')).toBe('2024');
      expect(formatDate(new Date('x'))).toBe('');
    });
  });

  it('wraps values', () => {
    expect([wrapValue(-1, 24), wrapValue(24, 24), wrapValue(25, 24), wrapValue(0, 60)]).toEqual([23, 0, 1, 0]);
    expect(padZero(5)).toBe('05');
    expect(padZero(2024, 4)).toBe('2024');
  });
});

describe('time helpers', () => {
  it('converts a 24 hour value into a 12 hour value', () => {
    expect(to12Hour(0)).toEqual({ hour: 12, period: 'AM' });
    expect(to12Hour(11)).toEqual({ hour: 11, period: 'AM' });
    expect(to12Hour(12)).toEqual({ hour: 12, period: 'PM' });
    expect(to12Hour(13)).toEqual({ hour: 1, period: 'PM' });
    expect(to12Hour(23)).toEqual({ hour: 11, period: 'PM' });
    expect(to12Hour(24)).toEqual({ hour: 12, period: 'AM' });
  });

  it('converts a 12 hour value into a 24 hour value', () => {
    expect(to24Hour(12, 'AM')).toBe(0);
    expect(to24Hour(1, 'AM')).toBe(1);
    expect(to24Hour(11, 'AM')).toBe(11);
    expect(to24Hour(12, 'PM')).toBe(12);
    expect(to24Hour(1, 'PM')).toBe(13);
    expect(to24Hour(11, 'PM')).toBe(23);
  });

  it('round trips every hour of the day', () => {
    for (let hour = 0; hour < 24; hour++) {
      const { hour: h12, period } = to12Hour(hour);
      expect(to24Hour(h12, period)).toBe(hour);
    }
  });

  it('builds the minute options of an interval', () => {
    expect(getMinuteOptions()).toHaveLength(60);
    expect(getMinuteOptions(15)).toEqual([0, 15, 30, 45]);
    expect(getMinuteOptions(5)).toHaveLength(12);
    expect(getMinuteOptions(60)).toEqual([0]);
    expect(getMinuteOptions(0)).toHaveLength(60);
    expect(getMinuteOptions(2.5)).toHaveLength(60);
    expect(getMinuteOptions(120)).toHaveLength(60);
  });

  it('snaps minutes to the interval without reaching 60', () => {
    expect(snapMinute(7, 5)).toBe(5);
    expect(snapMinute(8, 5)).toBe(10);
    expect(snapMinute(58, 5)).toBe(55);
    expect(snapMinute(59, 15)).toBe(45);
    expect(snapMinute(22, 15)).toBe(15);
    expect(snapMinute(-1, 5)).toBe(55);
    expect(snapMinute(33)).toBe(33);
    expect(snapMinute(40, 60)).toBe(0);
  });

  it('adds minutes wrapping around midnight', () => {
    expect(addMinutesToTime(23, 59, 1)).toEqual({ hour: 0, minute: 0 });
    expect(addMinutesToTime(0, 0, -1)).toEqual({ hour: 23, minute: 59 });
    expect(addMinutesToTime(10, 30, 45)).toEqual({ hour: 11, minute: 15 });
    expect(addMinutesToTime(10, 30, 24 * 60 * 2 + 5)).toEqual({ hour: 10, minute: 35 });
    expect(addMinutesToTime(0, 10, -70)).toEqual({ hour: 23, minute: 0 });
  });

  it('steps the hour wrapping around', () => {
    expect(stepHour(23, 1, true)).toBe(0);
    expect(stepHour(0, -1, true)).toBe(23);
    // 12 hour clock: the period is kept
    expect(stepHour(11, 1, false)).toBe(0);
    expect(stepHour(12, 1, false)).toBe(13);
    expect(stepHour(13, -1, false)).toBe(12);
    expect(stepHour(0, -1, false)).toBe(11);
    expect(stepHour(23, 1, false)).toBe(12);
  });

  it('steps the minute through the options of the interval', () => {
    expect(stepMinute(59, 1)).toBe(0);
    expect(stepMinute(0, -1)).toBe(59);
    expect(stepMinute(55, 1, 5)).toBe(0);
    expect(stepMinute(0, -1, 15)).toBe(45);
    expect(stepMinute(7, 1, 5)).toBe(10);
  });

  it('sets the time of a copy of a date', () => {
    const base = d(2024, 1, 5, 1, 2, 3);
    const result = setTime(base, 14, 45);
    expect(result).not.toBe(base);
    expect(result.getFullYear()).toBe(2024);
    expect([result.getHours(), result.getMinutes(), result.getSeconds(), result.getMilliseconds()]).toEqual([14, 45, 0, 0]);
    expect(base.getHours()).toBe(1);
    expect(setTime(base, 25, 61).getHours()).toBe(1);
    expect(isValidDate(setTime(new Date('x'), 1, 1))).toBe(true);
    expect(setTime(null, 7, 8).getHours()).toBe(7);
  });

  it('formats a time', () => {
    expect(formatTime(d(2024, 0, 1, 0, 5))).toBe('12:05 AM');
    expect(formatTime(d(2024, 0, 1, 13, 30))).toBe('1:30 PM');
    expect(formatTime(d(2024, 0, 1, 9, 7), { is24Hour: true })).toBe('09:07');
    expect(formatTime(d(2024, 0, 1, 15, 0), { amLabel: 'a.m.', pmLabel: 'p.m.' })).toBe('3:00 p.m.');
    expect(formatTime(d(2024, 0, 1, 3, 0), { amLabel: 'a.m.', pmLabel: 'p.m.' })).toBe('3:00 a.m.');
    expect(formatTime(new Date('x'))).toBe('');
  });
});

describe('DatePicker', () => {
  const id = 'date-picker-test-id';
  const day = (date: string) => `${id}-day-${date}`;

  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(d(2024, 1, 15, 12));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('calendar', () => {
    it('renders the month of the value with its weekday names', () => {
      const { getByText, getByTestId, queryByTestId } = render(<DatePicker value={d(2024, 1, 15)} />);

      expect(getByText('February 2024')).toBeTruthy();
      expect(getByTestId(day('2024-02-01'))).toBeTruthy();
      expect(getByTestId(day('2024-02-29'))).toBeTruthy();
      expect(queryByTestId(day('2024-03-01'))).toBeNull();
      expect(queryByTestId(day('2024-01-31'))).toBeNull();
    });

    it('shows 28 days in February of a non leap year', () => {
      const { getByTestId, queryByTestId } = render(<DatePicker value={d(2023, 1, 10)} />);
      expect(getByTestId(day('2023-02-28'))).toBeTruthy();
      expect(queryByTestId(day('2023-02-29'))).toBeNull();
    });

    it('starts at the current month without a value and at the nearest month of a range', () => {
      const current = render(<DatePicker />);
      expect(current.getByText('February 2024')).toBeTruthy();
      current.unmount();

      const future = render(<DatePicker minimumDate={d(2025, 5, 10)} />);
      expect(future.getByText('June 2025')).toBeTruthy();
      future.unmount();

      const past = render(<DatePicker maximumDate={d(2023, 3, 10)} />);
      expect(past.getByText('April 2023')).toBeTruthy();
    });

    it('marks the selected day and today', () => {
      const { getByTestId } = render(<DatePicker value={d(2024, 1, 20)} />);
      expect(getByTestId(day('2024-02-20')).props.accessibilityState).toMatchObject({ selected: true, disabled: false });
      expect(getByTestId(day('2024-02-15')).props.accessibilityState).toMatchObject({ selected: false });
      expect(getByTestId(day('2024-02-20')).props.accessibilityLabel).toBe('Tuesday, February 20, 2024');
    });

    it('treats an invalid Date as no selection', () => {
      const { getByTestId, getByText } = render(<DatePicker value={new Date('invalid')} />);
      expect(getByText('February 2024')).toBeTruthy();
      expect(getByTestId(day('2024-02-15')).props.accessibilityState.selected).toBe(false);
      expect(getByText('—')).toBeTruthy();
    });

    it('treats null as no selection', () => {
      const { getByText } = render(<DatePicker value={null} />);
      expect(getByText('—')).toBeTruthy();
    });

    it('orders the weekday row with firstDayOfWeek', () => {
      const weekdays = (props = {}) => {
        const view = render(<DatePicker {...props} />);
        const letters = view.getAllByText(/^[SMTWF]$/).map(node => node.props.children);
        view.unmount();
        return letters.join('');
      };

      expect(weekdays()).toBe('SMTWTFS');
      expect(weekdays({ firstDayOfWeek: 1 })).toBe('MTWTFSS');
      expect(weekdays({ firstDayOfWeek: 6 })).toBe('SSMTWTF');
    });

    it('uses custom month and day names', () => {
      const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
      const dayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
      const { getByText, getByTestId } = render(
        <DatePicker value={d(2024, 0, 5)} monthNames={monthNames} dayNames={dayNames} firstDayOfWeek={1} />,
      );

      expect(getByText('Ene 2024')).toBeTruthy();
      expect(getByText('Vie, Ene 5')).toBeTruthy();
      expect(getByTestId(day('2024-01-05')).props.accessibilityLabel).toBe('Viernes, Ene 5, 2024');
      expect(getByText('L')).toBeTruthy();
    });
  });

  describe('selecting', () => {
    it('calls onChange with the picked day keeping the time of the value', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<DatePicker value={d(2024, 1, 15, 10, 30, 15)} onChange={onChange} />);

      fireEvent.press(getByTestId(day('2024-02-20')));

      const picked: Date = onChange.mock.calls[0][0];
      expect(dateString(picked)).toBe('2024-02-20');
      expect([picked.getHours(), picked.getMinutes(), picked.getSeconds()]).toEqual([10, 30, 15]);
    });

    it('picks the start of the day when there is no value', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<DatePicker onChange={onChange} />);
      fireEvent.press(getByTestId(day('2024-02-20')));
      expect(onChange).toHaveBeenCalledWith(d(2024, 1, 20));
    });

    it('does not change the selection when controlled until the value changes', () => {
      const { getByTestId, rerender } = render(<DatePicker value={d(2024, 1, 15)} />);

      fireEvent.press(getByTestId(day('2024-02-20')));
      expect(getByTestId(day('2024-02-15')).props.accessibilityState.selected).toBe(true);
      expect(getByTestId(day('2024-02-20')).props.accessibilityState.selected).toBe(false);

      rerender(<DatePicker value={d(2024, 1, 20)} />);
      expect(getByTestId(day('2024-02-20')).props.accessibilityState.selected).toBe(true);
    });

    it('keeps its own selection when uncontrolled', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<DatePicker defaultValue={d(2024, 1, 15)} onChange={onChange} />);
      expect(getByTestId(day('2024-02-15')).props.accessibilityState.selected).toBe(true);

      fireEvent.press(getByTestId(day('2024-02-20')));
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(getByTestId(day('2024-02-20')).props.accessibilityState.selected).toBe(true);
      expect(getByTestId(day('2024-02-15')).props.accessibilityState.selected).toBe(false);
    });

    it('works without onChange', () => {
      const { getByTestId } = render(<DatePicker />);
      fireEvent.press(getByTestId(day('2024-02-20')));
      expect(getByTestId(day('2024-02-20')).props.accessibilityState.selected).toBe(true);
    });

    it('follows a value that moves to another month', () => {
      const { getByText, rerender } = render(<DatePicker value={d(2024, 1, 15)} />);
      rerender(<DatePicker value={d(2025, 6, 4)} />);
      expect(getByText('July 2025')).toBeTruthy();
    });

    it('ignores presses when disabled', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<DatePicker value={d(2024, 1, 15)} onChange={onChange} disabled />);

      fireEvent.press(getByTestId(day('2024-02-20')));
      fireEvent.press(getByTestId(`${id}-next`));
      fireEvent.press(getByTestId(`${id}-title`));
      expect(onChange).not.toHaveBeenCalled();
      expect(getByTestId(day('2024-02-20')).props.accessibilityState.disabled).toBe(true);
      expect(getByTestId(`${id}-next`).props.accessibilityState.disabled).toBe(true);
    });
  });

  describe('navigation', () => {
    it('moves between months and across the year boundary', () => {
      const { getByTestId, getByText } = render(<DatePicker value={d(2024, 0, 15)} />);

      fireEvent.press(getByTestId(`${id}-prev`));
      expect(getByText('December 2023')).toBeTruthy();
      expect(getByTestId(day('2023-12-31'))).toBeTruthy();

      fireEvent.press(getByTestId(`${id}-next`));
      fireEvent.press(getByTestId(`${id}-next`));
      expect(getByText('February 2024')).toBeTruthy();
    });

    it('keeps the navigation when the value is unchanged', () => {
      const { getByTestId, getByText, rerender } = render(<DatePicker value={d(2024, 1, 15)} />);
      fireEvent.press(getByTestId(`${id}-next`));
      rerender(<DatePicker value={d(2024, 1, 15)} />);
      expect(getByText('March 2024')).toBeTruthy();
    });

    it('disables the arrows at the limits of the range', () => {
      const { getByTestId } = render(
        <DatePicker value={d(2024, 1, 15)} minimumDate={d(2024, 1, 10)} maximumDate={d(2024, 2, 20)} />,
      );

      expect(getByTestId(`${id}-prev`).props.accessibilityState.disabled).toBe(true);
      expect(getByTestId(`${id}-next`).props.accessibilityState.disabled).toBe(false);

      fireEvent.press(getByTestId(`${id}-next`));
      expect(getByTestId(`${id}-next`).props.accessibilityState.disabled).toBe(true);
      expect(getByTestId(`${id}-prev`).props.accessibilityState.disabled).toBe(false);
    });
  });

  describe('minimumDate and maximumDate', () => {
    it('disables the days outside of the range and ignores their presses', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(
        <DatePicker value={d(2024, 1, 15)} minimumDate={d(2024, 1, 10)} maximumDate={d(2024, 1, 20)} onChange={onChange} />,
      );

      expect(getByTestId(day('2024-02-09')).props.accessibilityState.disabled).toBe(true);
      expect(getByTestId(day('2024-02-10')).props.accessibilityState.disabled).toBe(false);
      expect(getByTestId(day('2024-02-20')).props.accessibilityState.disabled).toBe(false);
      expect(getByTestId(day('2024-02-21')).props.accessibilityState.disabled).toBe(true);

      fireEvent.press(getByTestId(day('2024-02-09')));
      fireEvent.press(getByTestId(day('2024-02-21')));
      expect(onChange).not.toHaveBeenCalled();

      fireEvent.press(getByTestId(day('2024-02-10')));
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it('swaps a minimum that is after the maximum', () => {
      const { getByTestId } = render(
        <DatePicker value={d(2024, 1, 15)} minimumDate={d(2024, 1, 20)} maximumDate={d(2024, 1, 10)} />,
      );
      expect(getByTestId(day('2024-02-15')).props.accessibilityState.disabled).toBe(false);
      expect(getByTestId(day('2024-02-09')).props.accessibilityState.disabled).toBe(true);
      expect(getByTestId(day('2024-02-21')).props.accessibilityState.disabled).toBe(true);
    });

    it('ignores invalid bounds', () => {
      const { getByTestId } = render(<DatePicker value={d(2024, 1, 15)} minimumDate={new Date('x')} />);
      expect(getByTestId(day('2024-02-01')).props.accessibilityState.disabled).toBe(false);
    });
  });

  describe('header', () => {
    it('shows the title and the selected date in Material design', () => {
      const { getByText, getByTestId } = render(<DatePicker value={d(2024, 1, 15)} />);
      expect(getByTestId(`${id}-header`)).toBeTruthy();
      expect(getByText('Select date')).toBeTruthy();
      expect(getByText('Thu, Feb 15')).toBeTruthy();
    });

    it('supports a custom title and hiding the header', () => {
      const custom = render(<DatePicker value={d(2024, 1, 15)} headerTitle="Pick a day" />);
      expect(custom.getByText('Pick a day')).toBeTruthy();
      custom.unmount();

      const hidden = render(<DatePicker value={d(2024, 1, 15)} headerTitle="" />);
      expect(hidden.queryByTestId(`${id}-header`)).toBeNull();
    });

    it('formats the header according to the mode', () => {
      const month = render(<DatePicker value={d(2024, 1, 15)} mode="month" />);
      expect(month.getByText('February 2024')).toBeTruthy();
      month.unmount();

      const year = render(<DatePicker value={d(2024, 1, 15)} mode="year" />);
      expect(year.getAllByText('2024').length).toBeGreaterThan(0);
    });
  });

  describe('year and month views', () => {
    it('opens the year list from the title and returns to the calendar after picking a year', () => {
      const onChange = jest.fn();
      const { getByTestId, getByText, queryByTestId } = render(<DatePicker value={d(2024, 1, 15)} onChange={onChange} />);

      fireEvent.press(getByTestId(`${id}-title`));
      expect(queryByTestId(day('2024-02-15'))).toBeNull();
      expect(getByText('2020 – 2031')).toBeTruthy();
      expect(getByTestId(`${id}-year-2024`).props.accessibilityState.selected).toBe(true);

      fireEvent.press(getByTestId(`${id}-year-2026`));
      expect(getByText('February 2026')).toBeTruthy();
      expect(getByTestId(day('2026-02-28'))).toBeTruthy();
      expect(onChange).not.toHaveBeenCalled();
    });

    it('toggles the year list closed from the title and pages through years', () => {
      const { getByTestId, getByText } = render(<DatePicker value={d(2024, 1, 15)} />);

      fireEvent.press(getByTestId(`${id}-title`));
      fireEvent.press(getByTestId(`${id}-next`));
      expect(getByText('2032 – 2043')).toBeTruthy();
      fireEvent.press(getByTestId(`${id}-prev`));
      fireEvent.press(getByTestId(`${id}-prev`));
      expect(getByText('2008 – 2019')).toBeTruthy();

      fireEvent.press(getByTestId(`${id}-title`));
      expect(getByTestId(day('2024-02-15'))).toBeTruthy();
    });

    it('disables the years outside of the range and stops paging', () => {
      const { getByTestId } = render(
        <DatePicker value={d(2024, 1, 15)} minimumDate={d(2022, 0, 1)} maximumDate={d(2026, 11, 31)} />,
      );

      fireEvent.press(getByTestId(`${id}-title`));
      expect(getByTestId(`${id}-year-2021`).props.accessibilityState.disabled).toBe(true);
      expect(getByTestId(`${id}-year-2022`).props.accessibilityState.disabled).toBe(false);
      expect(getByTestId(`${id}-year-2027`).props.accessibilityState.disabled).toBe(true);
      expect(getByTestId(`${id}-prev`).props.accessibilityState.disabled).toBe(true);
      expect(getByTestId(`${id}-next`).props.accessibilityState.disabled).toBe(true);
    });

    it('clamps the displayed month when the picked year puts it outside of the range', () => {
      const { getByTestId, getByText } = render(<DatePicker value={d(2024, 1, 15)} minimumDate={d(2022, 5, 10)} />);

      fireEvent.press(getByTestId(`${id}-title`));
      fireEvent.press(getByTestId(`${id}-year-2022`));
      expect(getByText('June 2022')).toBeTruthy();
    });

    it('picks a month in month mode keeping the day inside the month', () => {
      const onChange = jest.fn();
      const { getByTestId, queryByTestId, getByText } = render(
        <DatePicker value={d(2024, 0, 31, 8)} mode="month" onChange={onChange} />,
      );

      expect(queryByTestId(day('2024-01-31'))).toBeNull();
      expect(getByText('2024')).toBeTruthy();
      expect(getByTestId(`${id}-month-0`).props.accessibilityState.selected).toBe(true);

      fireEvent.press(getByTestId(`${id}-month-1`));
      const picked: Date = onChange.mock.calls[0][0];
      expect(dateString(picked)).toBe('2024-02-29');
      expect(picked.getHours()).toBe(8);
    });

    it('moves between years in month mode and reaches the year list', () => {
      const onChange = jest.fn();
      const { getByTestId, getByText } = render(<DatePicker value={d(2024, 0, 10)} mode="month" onChange={onChange} />);

      fireEvent.press(getByTestId(`${id}-next`));
      expect(getByText('2025')).toBeTruthy();
      fireEvent.press(getByTestId(`${id}-prev`));
      fireEvent.press(getByTestId(`${id}-prev`));
      expect(getByText('2023')).toBeTruthy();
      expect(getByTestId(`${id}-month-0`).props.accessibilityState.selected).toBe(false);

      fireEvent.press(getByTestId(`${id}-title`));
      fireEvent.press(getByTestId(`${id}-year-2021`));
      expect(getByText('2021')).toBeTruthy();
      fireEvent.press(getByTestId(`${id}-month-4`));
      expect(dateString(onChange.mock.calls[0][0])).toBe('2021-05-10');
    });

    it('disables months outside of the range and stops the year arrows in month mode', () => {
      const { getByTestId } = render(
        <DatePicker value={d(2024, 5, 10)} mode="month" minimumDate={d(2024, 2, 15)} maximumDate={d(2024, 8, 1)} />,
      );

      expect(getByTestId(`${id}-month-1`).props.accessibilityState.disabled).toBe(true);
      expect(getByTestId(`${id}-month-2`).props.accessibilityState.disabled).toBe(false);
      expect(getByTestId(`${id}-month-8`).props.accessibilityState.disabled).toBe(false);
      expect(getByTestId(`${id}-month-9`).props.accessibilityState.disabled).toBe(true);
      expect(getByTestId(`${id}-prev`).props.accessibilityState.disabled).toBe(true);
      expect(getByTestId(`${id}-next`).props.accessibilityState.disabled).toBe(true);
    });

    it('picks a year in year mode keeping month and clamping the day', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<DatePicker value={d(2024, 1, 29)} mode="year" onChange={onChange} />);

      expect(getByTestId(`${id}-title`).props.accessibilityState.disabled).toBe(true);
      fireEvent.press(getByTestId(`${id}-year-2023`));
      expect(dateString(onChange.mock.calls[0][0])).toBe('2023-02-28');
    });

    it('picks a year in year mode without a value using the displayed month', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<DatePicker mode="year" onChange={onChange} />);
      fireEvent.press(getByTestId(`${id}-year-2025`));
      expect(dateString(onChange.mock.calls[0][0])).toBe('2025-02-01');
    });

    it('clamps a picked date into the range', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(
        <DatePicker value={d(2024, 5, 20)} mode="year" minimumDate={d(2023, 5, 25)} onChange={onChange} />,
      );
      fireEvent.press(getByTestId(`${id}-year-2023`));
      expect(dateString(onChange.mock.calls[0][0])).toBe('2023-06-25');
    });

    it('switches the view when the mode changes', () => {
      const { getByTestId, queryByTestId, rerender } = render(<DatePicker value={d(2024, 1, 15)} />);
      expect(getByTestId(day('2024-02-15'))).toBeTruthy();
      rerender(<DatePicker value={d(2024, 1, 15)} mode="year" />);
      expect(queryByTestId(day('2024-02-15'))).toBeNull();
      expect(getByTestId(`${id}-year-2024`)).toBeTruthy();
    });
  });

  describe('iOS wheel', () => {
    const wheel = (props = {}) => render(<DatePicker design="ios" display="wheel" value={d(2024, 1, 15, 9)} {...props} />);
    const scrollEnd = (getByTestId: any, testID: string, y: number) =>
      fireEvent(getByTestId(testID), 'momentumScrollEnd', { nativeEvent: { contentOffset: { y } } });

    it('renders the month, day and year columns', () => {
      const { getByTestId, queryByTestId } = wheel();
      expect(getByTestId(`${id}-wheel-month`)).toBeTruthy();
      expect(getByTestId(`${id}-wheel-day`)).toBeTruthy();
      expect(getByTestId(`${id}-wheel-year`)).toBeTruthy();
      expect(queryByTestId(`${id}-title`)).toBeNull();
      expect(getByTestId(`${id}-wheel-day-item-28`)).toBeTruthy();
      expect(queryByTestId(`${id}-wheel-day-item-29`)).toBeNull();
    });

    it('changes the month keeping the day inside it and the time of the day', () => {
      const onChange = jest.fn();
      const { getByTestId } = wheel({ value: d(2024, 0, 31, 9), onChange });

      fireEvent.press(getByTestId(`${id}-wheel-month-item-1`));
      const picked: Date = onChange.mock.calls[0][0];
      expect(dateString(picked)).toBe('2024-02-29');
      expect(picked.getHours()).toBe(9);
    });

    it('changes the month when the wheel stops scrolling and wraps the looped column', () => {
      const onChange = jest.fn();
      const { getByTestId } = wheel({ onChange });

      // the looped column repeats its options 3 times, the middle copy starts at 12 items
      scrollEnd(getByTestId, `${id}-wheel-month`, (12 + 5) * 36);
      expect(dateString(onChange.mock.calls[0][0])).toBe('2024-06-15');

      scrollEnd(getByTestId, `${id}-wheel-month`, (12 + 14) * 36);
      expect(dateString(onChange.mock.calls[1][0])).toBe('2024-03-15');

      scrollEnd(getByTestId, `${id}-wheel-month`, (12 - 1) * 36);
      expect(dateString(onChange.mock.calls[2][0])).toBe('2024-12-15');
    });

    it('does not call onChange when the wheel stops on the selected item', () => {
      const onChange = jest.fn();
      const { getByTestId } = wheel({ onChange });
      scrollEnd(getByTestId, `${id}-wheel-day`, 14 * 36);
      expect(onChange).not.toHaveBeenCalled();
    });

    it('changes the day and the year and clamps the index to the options', () => {
      const onChange = jest.fn();
      const { getByTestId } = wheel({ onChange, minimumDate: d(2022, 0, 1), maximumDate: d(2025, 11, 31) });

      fireEvent.press(getByTestId(`${id}-wheel-day-item-9`));
      expect(dateString(onChange.mock.calls[0][0])).toBe('2024-02-10');

      scrollEnd(getByTestId, `${id}-wheel-year`, 3 * 36);
      expect(dateString(onChange.mock.calls[1][0])).toBe('2025-02-15');

      scrollEnd(getByTestId, `${id}-wheel-year`, 100 * 36);
      expect(dateString(onChange.mock.calls[2][0])).toBe('2025-02-15');
    });

    it('clamps the picked date into the range', () => {
      const onChange = jest.fn();
      const { getByTestId } = wheel({ onChange, maximumDate: d(2024, 1, 20) });
      fireEvent.press(getByTestId(`${id}-wheel-day-item-24`));
      expect(dateString(onChange.mock.calls[0][0])).toBe('2024-02-20');
    });

    it('steps a column with the accessibility actions', () => {
      const onChange = jest.fn();
      const { getByTestId } = wheel({ onChange });

      fireEvent(getByTestId(`${id}-wheel-day`), 'accessibilityAction', { nativeEvent: { actionName: 'increment' } });
      fireEvent(getByTestId(`${id}-wheel-day`), 'accessibilityAction', { nativeEvent: { actionName: 'decrement' } });
      fireEvent(getByTestId(`${id}-wheel-day`), 'accessibilityAction', { nativeEvent: { actionName: 'activate' } });
      expect(onChange).toHaveBeenCalledTimes(2);
      expect(dateString(onChange.mock.calls[0][0])).toBe('2024-02-16');
      expect(dateString(onChange.mock.calls[1][0])).toBe('2024-02-14');
      expect(getByTestId(`${id}-wheel-day`).props.accessibilityValue).toEqual({ text: '15' });
      expect(getByTestId(`${id}-wheel-day`).props.accessibilityLabel).toBe('Day');
    });

    it('wraps the looped month column with the accessibility action', () => {
      const onChange = jest.fn();
      const { getByTestId } = wheel({ value: d(2024, 11, 15), onChange });
      fireEvent(getByTestId(`${id}-wheel-month`), 'accessibilityAction', { nativeEvent: { actionName: 'increment' } });
      expect(dateString(onChange.mock.calls[0][0])).toBe('2024-01-15');
    });

    it('supports the month and year modes', () => {
      const month = wheel({ mode: 'month' });
      expect(month.getByTestId(`${id}-wheel-month`)).toBeTruthy();
      expect(month.queryByTestId(`${id}-wheel-day`)).toBeNull();
      month.unmount();

      const year = wheel({ mode: 'year' });
      expect(year.queryByTestId(`${id}-wheel-month`)).toBeNull();
      expect(year.getByTestId(`${id}-wheel-year`)).toBeTruthy();
    });

    it('starts at today when nothing is selected and ignores presses when disabled', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<DatePicker design="ios" display="wheel" disabled onChange={onChange} />);
      expect(getByTestId(`${id}-wheel-day`).props.accessibilityValue).toEqual({ text: '15' });
      fireEvent.press(getByTestId(`${id}-wheel-day-item-3`));
      expect(onChange).not.toHaveBeenCalled();
    });

    it('is ignored in Material design', () => {
      const { queryByTestId, getByTestId } = render(<DatePicker display="wheel" value={d(2024, 1, 15)} />);
      expect(queryByTestId(`${id}-wheel-day`)).toBeNull();
      expect(getByTestId(day('2024-02-15'))).toBeTruthy();
    });
  });

  describe('design', () => {
    it('renders the Material calendar with a rounded surface and a primary selection', () => {
      const { getByTestId, getByText } = render(<DatePicker value={d(2024, 1, 15)} />);
      expect(style(getByTestId(id)).borderRadius).toBe(16);
      expect(style(getByText('15')).color).toBe('#FFFFFF');
    });

    it('renders the compact iOS calendar with a blue selection and no header', () => {
      const { getByTestId, getByText, queryByTestId } = render(<DatePicker design="ios" value={d(2024, 1, 20)} />);

      expect(style(getByTestId(id)).borderRadius).toBe(14);
      expect(style(getByText('20')).color).toBe('#FFFFFF');
      expect(style(getByText('15')).color).toBe('#007AFF');
      expect(queryByTestId(`${id}-header`)).toBeNull();
      expect(getByText('›')).toBeTruthy();
      expect(getByText('February 2024')).toBeTruthy();
    });

    it('dims the disabled days with the iOS opacity', () => {
      const { getByTestId } = render(<DatePicker design="ios" value={d(2024, 1, 15)} minimumDate={d(2024, 1, 10)} />);
      expect(style(getByTestId(day('2024-02-09'))).opacity).toBe(0.4);
    });

    it('uses the ThemeProvider design and lets the prop win', () => {
      const provider = render(<DatePicker value={d(2024, 1, 15)} />, { themeProps: { design: 'ios' } });
      expect(style(provider.getByTestId(id)).borderRadius).toBe(14);
      provider.unmount();

      const override = render(<DatePicker design="material" value={d(2024, 1, 15)} />, { themeProps: { design: 'ios' } });
      expect(style(override.getByTestId(id)).borderRadius).toBe(16);
    });

    it('renders in dark mode and for every theme version', () => {
      (['v1', 'v2', 'v3', 'v4', 'v5'] as const).forEach(themeVersion => {
        (['material', 'ios'] as const).forEach(design => {
          const view = render(<DatePicker design={design} value={d(2024, 1, 15)} />, {
            themeProps: { themeVersion, mode: 'dark' },
          });
          expect(view.getByText('February 2024')).toBeTruthy();
          view.unmount();
        });
      });
    });

    it('applies style, sx and forwards the ref', () => {
      const ref = createRef<View>();
      const { getByTestId } = render(<DatePicker ref={ref} style={{ marginTop: 7 }} sx={{ p: 30 }} />);
      expect(ref.current).toBeTruthy();
      expect(style(getByTestId(id)).marginTop).toBe(7);
      expect(style(getByTestId(id)).padding).toBeDefined();
    });
  });
});

describe('DatePickerModal', () => {
  const id = 'date-picker-modal-test-id';

  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(d(2024, 1, 15, 12));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('renders nothing while hidden', () => {
    const { queryByTestId } = render(<DatePickerModal value={d(2024, 1, 15)} />);
    expect(queryByTestId(`${id}-card`)).toBeNull();
  });

  it('shows the picker with the title and the value when visible', () => {
    const { getByText, getByTestId } = render(<DatePickerModal visible value={d(2024, 1, 15)} title="Birthday" />);
    expect(getByText('Birthday')).toBeTruthy();
    expect(getByText('February 2024')).toBeTruthy();
    expect(getByTestId(`${id}-day-2024-02-15`).props.accessibilityState.selected).toBe(true);
    expect(getByText('OK')).toBeTruthy();
    expect(getByText('Cancel')).toBeTruthy();
  });

  it('confirms the picked date and closes', () => {
    const onConfirm = jest.fn();
    const onClose = jest.fn();
    const { getByTestId } = render(<DatePickerModal visible value={d(2024, 1, 15, 9)} onConfirm={onConfirm} onClose={onClose} />);

    fireEvent.press(getByTestId(`${id}-day-2024-02-20`));
    expect(onConfirm).not.toHaveBeenCalled();

    fireEvent.press(getByTestId(`${id}-confirm`));
    expect(dateString(onConfirm.mock.calls[0][0])).toBe('2024-02-20');
    expect(onConfirm.mock.calls[0][0].getHours()).toBe(9);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('confirms the initial value when nothing was changed', () => {
    const onConfirm = jest.fn();
    const { getByTestId } = render(<DatePickerModal visible value={d(2024, 1, 15)} onConfirm={onConfirm} />);
    fireEvent.press(getByTestId(`${id}-confirm`));
    expect(dateString(onConfirm.mock.calls[0][0])).toBe('2024-02-15');
  });

  it('cannot be confirmed without a date', () => {
    const onConfirm = jest.fn();
    const onClose = jest.fn();
    const { getByTestId } = render(<DatePickerModal visible onConfirm={onConfirm} onClose={onClose} />);

    expect(getByTestId(`${id}-confirm`).props.accessibilityState.disabled).toBe(true);
    fireEvent.press(getByTestId(`${id}-confirm`));
    expect(onConfirm).not.toHaveBeenCalled();

    fireEvent.press(getByTestId(`${id}-day-2024-02-10`));
    fireEvent.press(getByTestId(`${id}-confirm`));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('works without callbacks', () => {
    const { getByTestId } = render(<DatePickerModal visible value={d(2024, 1, 15)} />);
    fireEvent.press(getByTestId(`${id}-confirm`));
    fireEvent.press(getByTestId(`${id}-cancel`));
    fireEvent.press(getByTestId(`${id}-backdrop`));
  });

  it('closes without confirming from cancel, the backdrop and the back button', () => {
    const onConfirm = jest.fn();
    const onClose = jest.fn();
    const { getByTestId, UNSAFE_getByType } = render(
      <DatePickerModal visible value={d(2024, 1, 15)} onConfirm={onConfirm} onClose={onClose} />,
    );

    fireEvent.press(getByTestId(`${id}-cancel`));
    fireEvent.press(getByTestId(`${id}-backdrop`));
    const { Modal } = require('react-native');
    act(() => UNSAFE_getByType(Modal).props.onRequestClose());

    expect(onClose).toHaveBeenCalledTimes(3);
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('starts from the value again every time it opens', () => {
    const { getByTestId, rerender } = render(<DatePickerModal visible value={d(2024, 1, 15)} />);
    fireEvent.press(getByTestId(`${id}-day-2024-02-20`));

    rerender(<DatePickerModal visible={false} value={d(2024, 1, 15)} />);
    rerender(<DatePickerModal visible value={d(2024, 1, 15)} />);
    expect(getByTestId(`${id}-day-2024-02-15`).props.accessibilityState.selected).toBe(true);
    expect(getByTestId(`${id}-day-2024-02-20`).props.accessibilityState.selected).toBe(false);
  });

  it('applies the date picker options and the labels', () => {
    const { getByText, getByTestId } = render(
      <DatePickerModal
        visible
        value={d(2024, 1, 15)}
        minimumDate={d(2024, 1, 10)}
        confirmLabel="Save"
        cancelLabel="Dismiss"
        firstDayOfWeek={1}
      />,
    );
    expect(getByText('Save')).toBeTruthy();
    expect(getByText('Dismiss')).toBeTruthy();
    expect(getByTestId(`${id}-day-2024-02-09`).props.accessibilityState.disabled).toBe(true);
  });

  it('renders the iOS design with a Done button and the iOS card', () => {
    const { getByText, getByTestId, queryByText } = render(
      <DatePickerModal visible design="ios" value={d(2024, 1, 15)} title="Hidden" />,
    );
    expect(getByText('Done')).toBeTruthy();
    expect(queryByText('Hidden')).toBeNull();
    expect(style(getByTestId(`${id}-card`)).borderRadius).toBe(14);
  });

  it('renders the Material card with large corners, in the ThemeProvider design and in dark mode', () => {
    const material = render(<DatePickerModal visible value={d(2024, 1, 15)} style={{ margin: 4 }} />);
    expect(style(material.getByTestId(`${id}-card`))).toMatchObject({ borderRadius: 28, margin: 4 });
    material.unmount();

    const provider = render(<DatePickerModal visible value={d(2024, 1, 15)} />, { themeProps: { design: 'ios', mode: 'dark' } });
    expect(provider.getByText('Done')).toBeTruthy();
  });

  it('uses a custom testID', () => {
    const { getByTestId } = render(<DatePickerModal visible testID="custom" value={d(2024, 1, 15)} />);
    expect(getByTestId('custom-card')).toBeTruthy();
    expect(getByTestId('custom-confirm')).toBeTruthy();
  });
});

describe('TimePicker', () => {
  const id = 'time-picker-test-id';
  const value = d(2024, 0, 15, 9, 5, 30);

  const typeIn = (getByTestId: any, field: 'hour' | 'minute', text: string) => {
    const input = getByTestId(`${id}-${field}-input`);
    fireEvent(input, 'focus');
    fireEvent.changeText(input, text);
    fireEvent(input, 'endEditing');
  };
  const lastChange = (onChange: jest.Mock) => onChange.mock.calls[onChange.mock.calls.length - 1][0] as Date;
  const hm = (date: Date) => [date.getHours(), date.getMinutes()];
  const action = (getByTestId: any, testID: string, actionName: string) =>
    fireEvent(getByTestId(testID), 'accessibilityAction', { nativeEvent: { actionName } });

  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(d(2024, 1, 15, 14, 45));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('Material', () => {
    it('shows the hour, the minute and the period of a 12 hour clock', () => {
      const { getByTestId, getByText } = render(<TimePicker value={value} />);

      expect(getByTestId(`${id}-hour-input`).props.value).toBe('09');
      expect(getByTestId(`${id}-minute-input`).props.value).toBe('05');
      expect(getByTestId(`${id}-am`).props.accessibilityState.selected).toBe(true);
      expect(getByTestId(`${id}-pm`).props.accessibilityState.selected).toBe(false);
      expect(getByText('Select time')).toBeTruthy();
      expect(getByText('Hour')).toBeTruthy();
      expect(getByText('Minute')).toBeTruthy();
    });

    it('converts the afternoon and midnight hours', () => {
      const pm = render(<TimePicker value={d(2024, 0, 1, 15, 30)} />);
      expect(pm.getByTestId(`${id}-hour-input`).props.value).toBe('03');
      expect(pm.getByTestId(`${id}-pm`).props.accessibilityState.selected).toBe(true);
      pm.unmount();

      const midnight = render(<TimePicker value={d(2024, 0, 1, 0, 0)} />);
      expect(midnight.getByTestId(`${id}-hour-input`).props.value).toBe('12');
      expect(midnight.getByTestId(`${id}-am`).props.accessibilityState.selected).toBe(true);
    });

    it('shows a 24 hour clock without the period toggle', () => {
      const { getByTestId, queryByTestId } = render(<TimePicker value={d(2024, 0, 1, 15, 30)} is24Hour />);
      expect(getByTestId(`${id}-hour-input`).props.value).toBe('15');
      expect(queryByTestId(`${id}-am`)).toBeNull();
      expect(queryByTestId(`${id}-pm`)).toBeNull();
    });

    it('commits a typed hour keeping the minute and the date, and resets the seconds', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<TimePicker value={value} onChange={onChange} />);

      typeIn(getByTestId, 'hour', '11');

      const next = lastChange(onChange);
      expect(hm(next)).toEqual([11, 5]);
      expect(dateString(next)).toBe('2024-01-15');
      expect(next.getSeconds()).toBe(0);
      expect(value.getHours()).toBe(9);
    });

    it('keeps the period of a typed 12 hour value', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<TimePicker value={d(2024, 0, 1, 15, 30)} onChange={onChange} />);

      typeIn(getByTestId, 'hour', '4');
      expect(hm(lastChange(onChange))).toEqual([16, 30]);
      typeIn(getByTestId, 'hour', '12');
      expect(hm(lastChange(onChange))).toEqual([12, 30]);
    });

    it('turns 12 AM into midnight and clamps out of range hours', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<TimePicker value={value} onChange={onChange} />);

      typeIn(getByTestId, 'hour', '12');
      expect(hm(lastChange(onChange))).toEqual([0, 5]);
      typeIn(getByTestId, 'hour', '0');
      expect(hm(lastChange(onChange))).toEqual([1, 5]);
      typeIn(getByTestId, 'hour', '45');
      expect(hm(lastChange(onChange))).toEqual([0, 5]);
    });

    it('clamps hours of a 24 hour clock', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<TimePicker value={value} is24Hour onChange={onChange} />);

      typeIn(getByTestId, 'hour', '23');
      expect(hm(lastChange(onChange))).toEqual([23, 5]);
      typeIn(getByTestId, 'hour', '99');
      expect(hm(lastChange(onChange))).toEqual([23, 5]);
      typeIn(getByTestId, 'hour', '0');
      expect(hm(lastChange(onChange))).toEqual([0, 5]);
    });

    it('commits typed minutes and clamps them to 59', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<TimePicker value={value} onChange={onChange} />);

      typeIn(getByTestId, 'minute', '45');
      expect(hm(lastChange(onChange))).toEqual([9, 45]);
      typeIn(getByTestId, 'minute', '99');
      expect(hm(lastChange(onChange))).toEqual([9, 59]);
    });

    it('snaps typed and displayed minutes to the minuteInterval', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<TimePicker value={d(2024, 0, 1, 9, 7)} minuteInterval={15} onChange={onChange} />);
      expect(getByTestId(`${id}-minute-input`).props.value).toBe('00');

      typeIn(getByTestId, 'minute', '22');
      expect(lastChange(onChange).getMinutes()).toBe(15);
      typeIn(getByTestId, 'minute', '53');
      expect(lastChange(onChange).getMinutes()).toBe(45);
    });

    it('shows the draft while typing and sanitizes it', () => {
      const { getByTestId } = render(<TimePicker value={value} />);
      const input = getByTestId(`${id}-hour-input`);

      fireEvent(input, 'focus');
      fireEvent.changeText(input, 'a1b2c3');
      expect(getByTestId(`${id}-hour-input`).props.value).toBe('12');
      expect(style(getByTestId(`${id}-hour-input`)).borderColor).not.toBe('transparent');

      fireEvent(input, 'endEditing');
      expect(style(getByTestId(`${id}-hour-input`)).borderColor).toBe('transparent');
    });

    it('does nothing when the typed text is not a number', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<TimePicker value={value} onChange={onChange} />);

      typeIn(getByTestId, 'hour', '');
      typeIn(getByTestId, 'minute', 'ab');
      expect(onChange).not.toHaveBeenCalled();
      expect(getByTestId(`${id}-hour-input`).props.value).toBe('09');
    });

    it('toggles AM and PM', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<TimePicker value={value} onChange={onChange} />);

      fireEvent.press(getByTestId(`${id}-am`));
      expect(onChange).not.toHaveBeenCalled();

      fireEvent.press(getByTestId(`${id}-pm`));
      expect(hm(lastChange(onChange))).toEqual([21, 5]);
    });

    it('toggles from PM to AM around noon and midnight', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<TimePicker value={d(2024, 0, 1, 12, 0)} onChange={onChange} />);
      fireEvent.press(getByTestId(`${id}-am`));
      expect(hm(lastChange(onChange))).toEqual([0, 0]);
    });

    it('steps the hour and the minute with wrap-around using accessibility actions', () => {
      const onChange = jest.fn();
      const { getByTestId, rerender } = render(<TimePicker value={d(2024, 0, 1, 23, 59)} is24Hour onChange={onChange} />);

      action(getByTestId, `${id}-hour-input`, 'increment');
      expect(hm(lastChange(onChange))).toEqual([0, 59]);
      action(getByTestId, `${id}-minute-input`, 'increment');
      expect(hm(lastChange(onChange))).toEqual([23, 0]);

      rerender(<TimePicker value={d(2024, 0, 1, 0, 0)} is24Hour onChange={onChange} />);
      action(getByTestId, `${id}-hour-input`, 'decrement');
      expect(hm(lastChange(onChange))).toEqual([23, 0]);
      action(getByTestId, `${id}-minute-input`, 'decrement');
      expect(hm(lastChange(onChange))).toEqual([0, 59]);

      rerender(<TimePicker value={d(2024, 0, 1, 12, 0)} onChange={onChange} />);
      action(getByTestId, `${id}-hour-input`, 'increment');
      expect(hm(lastChange(onChange))).toEqual([13, 0]);

      const calls = onChange.mock.calls.length;
      action(getByTestId, `${id}-hour-input`, 'longpress');
      expect(onChange).toHaveBeenCalledTimes(calls);
    });

    it('steps the minute by the interval', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<TimePicker value={d(2024, 0, 1, 9, 55)} minuteInterval={5} onChange={onChange} />);
      action(getByTestId, `${id}-minute-input`, 'increment');
      expect(hm(lastChange(onChange))).toEqual([9, 0]);
    });

    it('is disabled', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<TimePicker value={value} onChange={onChange} disabled />);

      expect(getByTestId(`${id}-hour-input`).props.editable).toBe(false);
      fireEvent.press(getByTestId(`${id}-pm`));
      expect(onChange).not.toHaveBeenCalled();
      expect(style(getByTestId(id)).opacity).toBe(0.6);
    });

    it('supports custom labels and hiding the title', () => {
      const { getByText, queryByText } = render(
        <TimePicker value={value} title="" hourLabel="Heure" minuteLabel="Min" amLabel="matin" pmLabel="soir" />,
      );
      expect(queryByText('Select time')).toBeNull();
      expect(getByText('Heure')).toBeTruthy();
      expect(getByText('Min')).toBeTruthy();
      expect(getByText('matin')).toBeTruthy();
      expect(getByText('soir')).toBeTruthy();
    });
  });

  describe('value handling', () => {
    it('does not change when controlled until the value changes', () => {
      const { getByTestId, rerender } = render(<TimePicker value={value} />);
      typeIn(getByTestId, 'hour', '11');
      expect(getByTestId(`${id}-hour-input`).props.value).toBe('09');

      rerender(<TimePicker value={d(2024, 0, 15, 11, 5)} />);
      expect(getByTestId(`${id}-hour-input`).props.value).toBe('11');
    });

    it('keeps its own state when uncontrolled', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<TimePicker defaultValue={d(2024, 0, 1, 8, 20)} onChange={onChange} />);
      expect(getByTestId(`${id}-hour-input`).props.value).toBe('08');

      typeIn(getByTestId, 'hour', '10');
      expect(getByTestId(`${id}-hour-input`).props.value).toBe('10');
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it('starts at the current time without a value', () => {
      const { getByTestId } = render(<TimePicker />);
      expect(getByTestId(`${id}-hour-input`).props.value).toBe('02');
      expect(getByTestId(`${id}-minute-input`).props.value).toBe('45');
      expect(getByTestId(`${id}-pm`).props.accessibilityState.selected).toBe(true);
    });

    it('falls back to its own state for an invalid Date', () => {
      const { getByTestId } = render(<TimePicker value={new Date('x')} defaultValue={d(2024, 0, 1, 6, 10)} />);
      expect(getByTestId(`${id}-hour-input`).props.value).toBe('06');

      const invalidDefault = render(<TimePicker defaultValue={new Date('x')} />);
      expect(invalidDefault.getByTestId(`${id}-hour-input`).props.value).toBe('02');
    });

    it('commits without onChange and uses today for a value without a date', () => {
      const { getByTestId } = render(<TimePicker />);
      typeIn(getByTestId, 'hour', '5');
      expect(getByTestId(`${id}-hour-input`).props.value).toBe('05');
    });

    it('formats the picked time with formatTime', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<TimePicker value={value} onChange={onChange} />);
      fireEvent.press(getByTestId(`${id}-pm`));
      expect(formatTime(lastChange(onChange))).toBe('9:05 PM');
    });
  });

  describe('iOS wheels', () => {
    const renderWheels = (props = {}) => render(<TimePicker design="ios" value={d(2024, 0, 15, 11, 5)} {...props} />);
    const scrollEnd = (getByTestId: any, testID: string, y: number) =>
      fireEvent(getByTestId(testID), 'momentumScrollEnd', { nativeEvent: { contentOffset: { y } } });

    it('renders hour, minute and period wheels', () => {
      const { getByTestId, queryByTestId } = renderWheels();
      expect(getByTestId(`${id}-hour`).props.accessibilityValue).toEqual({ text: '11' });
      expect(getByTestId(`${id}-minute`).props.accessibilityValue).toEqual({ text: '05' });
      expect(getByTestId(`${id}-period`).props.accessibilityValue).toEqual({ text: 'AM' });
      expect(getByTestId(`${id}-hour`).props.snapToInterval).toBe(36);
      expect(queryByTestId(`${id}-input`)).toBeNull();
    });

    it('offers 12 hours, 60 minutes and 2 periods', () => {
      const { getByTestId, queryByTestId } = renderWheels();
      expect(getByTestId(`${id}-hour-item-11`)).toBeTruthy();
      expect(queryByTestId(`${id}-hour-item-12`)).toBeNull();
      expect(getByTestId(`${id}-minute-item-59`)).toBeTruthy();
      expect(getByTestId(`${id}-period-item-1`)).toBeTruthy();
      expect(queryByTestId(`${id}-period-item-2`)).toBeNull();
    });

    it('wraps from 11 AM to 12 AM and from 12 PM to 1 PM using the hour wheel', () => {
      const onChange = jest.fn();
      const { getByTestId, rerender } = renderWheels({ onChange });

      // 12 is the 12th option
      fireEvent.press(getByTestId(`${id}-hour-item-11`));
      expect(hm(lastChange(onChange))).toEqual([0, 5]);

      rerender(<TimePicker design="ios" value={d(2024, 0, 15, 12, 5)} onChange={onChange} />);
      fireEvent.press(getByTestId(`${id}-hour-item-0`));
      expect(hm(lastChange(onChange))).toEqual([13, 5]);
    });

    it('scrolls past the ends of the looped columns', () => {
      const onChange = jest.fn();
      const { getByTestId, rerender } = renderWheels({ onChange });

      // 3 copies of 12 hours, the middle copy starts at 12 items
      scrollEnd(getByTestId, `${id}-hour`, (12 + 0) * 36);
      expect(hm(lastChange(onChange))).toEqual([1, 5]);
      scrollEnd(getByTestId, `${id}-hour`, (24 + 2) * 36);
      expect(hm(lastChange(onChange))).toEqual([3, 5]);
      scrollEnd(getByTestId, `${id}-hour`, 11 * 36);
      expect(hm(lastChange(onChange))).toEqual([0, 5]);

      rerender(<TimePicker design="ios" value={d(2024, 0, 15, 11, 59)} onChange={onChange} />);
      scrollEnd(getByTestId, `${id}-minute`, (60 + 61) * 36);
      expect(hm(lastChange(onChange))).toEqual([11, 1]);
      scrollEnd(getByTestId, `${id}-minute`, 58 * 36);
      expect(hm(lastChange(onChange))).toEqual([11, 58]);
    });

    it('switches the period', () => {
      const onChange = jest.fn();
      const { getByTestId } = renderWheels({ onChange });

      fireEvent.press(getByTestId(`${id}-period-item-1`));
      expect(hm(lastChange(onChange))).toEqual([23, 5]);

      fireEvent.press(getByTestId(`${id}-period-item-0`));
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it('does not call onChange when the wheel stops on the selected item', () => {
      const onChange = jest.fn();
      const { getByTestId } = renderWheels({ onChange });
      scrollEnd(getByTestId, `${id}-minute`, (60 + 5) * 36);
      expect(onChange).not.toHaveBeenCalled();
    });

    it('uses a 24 hour clock without the period wheel', () => {
      const onChange = jest.fn();
      const { getByTestId, queryByTestId } = renderWheels({ is24Hour: true, value: d(2024, 0, 15, 23, 5), onChange });

      expect(queryByTestId(`${id}-period`)).toBeNull();
      expect(getByTestId(`${id}-hour`).props.accessibilityValue).toEqual({ text: '23' });
      expect(getByTestId(`${id}-hour-item-23`)).toBeTruthy();

      action(getByTestId, `${id}-hour`, 'increment');
      expect(hm(lastChange(onChange))).toEqual([0, 5]);
      action(getByTestId, `${id}-hour`, 'decrement');
      expect(hm(lastChange(onChange))).toEqual([22, 5]);
    });

    it('uses the minuteInterval for the minute wheel and snaps the shown minute', () => {
      const onChange = jest.fn();
      const { getByTestId, queryByTestId } = renderWheels({ minuteInterval: 15, value: d(2024, 0, 15, 11, 31), onChange });

      expect(getByTestId(`${id}-minute`).props.accessibilityValue).toEqual({ text: '30' });
      expect(getByTestId(`${id}-minute-item-3`)).toBeTruthy();
      expect(queryByTestId(`${id}-minute-item-4`)).toBeNull();

      action(getByTestId, `${id}-minute`, 'increment');
      expect(hm(lastChange(onChange))).toEqual([11, 45]);
    });

    it('is disabled', () => {
      const onChange = jest.fn();
      const { getByTestId } = renderWheels({ disabled: true, onChange });
      fireEvent.press(getByTestId(`${id}-period-item-1`));
      expect(onChange).not.toHaveBeenCalled();
      expect(getByTestId(`${id}-hour`).props.scrollEnabled).toBe(false);
      expect(style(getByTestId(id)).opacity).toBe(0.4);
    });

    it('supports custom period labels', () => {
      const { getByText } = renderWheels({ amLabel: 'matin', pmLabel: 'soir' });
      expect(getByText('matin')).toBeTruthy();
      expect(getByText('soir')).toBeTruthy();
    });

    it('renders the iOS card', () => {
      const { getByTestId } = renderWheels();
      expect(style(getByTestId(id))).toMatchObject({ borderRadius: 14, backgroundColor: '#FFFFFF' });
    });
  });

  describe('design', () => {
    it('renders the Material picker by default and the iOS wheels with the design prop', () => {
      const material = render(<TimePicker value={value} />);
      expect(style(material.getByTestId(id)).borderRadius).toBe(16);
      expect(material.getByTestId(`${id}-hour-input`)).toBeTruthy();
      material.unmount();

      const ios = render(<TimePicker design="ios" value={value} />);
      expect(ios.queryByTestId(`${id}-hour-input`)).toBeNull();
    });

    it('uses the ThemeProvider design and lets the prop win', () => {
      const provider = render(<TimePicker value={value} />, { themeProps: { design: 'ios' } });
      expect(provider.getByTestId(`${id}-hour`)).toBeTruthy();
      provider.unmount();

      const override = render(<TimePicker design="material" value={value} />, { themeProps: { design: 'ios' } });
      expect(override.getByTestId(`${id}-hour-input`)).toBeTruthy();
    });

    it('renders in dark mode and for every theme version', () => {
      (['v1', 'v2', 'v3', 'v4', 'v5'] as const).forEach(themeVersion => {
        (['material', 'ios'] as const).forEach(design => {
          const view = render(<TimePicker design={design} value={value} />, { themeProps: { themeVersion, mode: 'dark' } });
          expect(view.getByTestId(id)).toBeTruthy();
          view.unmount();
        });
      });
    });

    it('applies style, sx and forwards the ref for both designs', () => {
      const ref = createRef<View>();
      const material = render(<TimePicker ref={ref} style={{ marginTop: 7 }} sx={{ p: 30 }} />);
      expect(ref.current).toBeTruthy();
      expect(style(material.getByTestId(id)).marginTop).toBe(7);
      expect(style(material.getByTestId(id)).padding).toBeDefined();
      material.unmount();

      const ios = render(<TimePicker design="ios" style={{ marginTop: 9 }} testID="custom" />);
      expect(style(ios.getByTestId('custom')).marginTop).toBe(9);
    });
  });
});

describe('DatePicker accessibility and RTL', () => {
  const id = 'date-picker-test-id';

  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(d(2024, 1, 15, 12));
  });

  afterEach(() => {
    setRTL(false);
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  it('should expose every day as a button with the full date, the selected and the disabled state', () => {
    const { getByTestId } = render(<DatePicker value={d(2024, 1, 15)} minimumDate={d(2024, 1, 10)} />);

    expect(getByTestId(`${id}-day-2024-02-15`).props).toMatchObject({
      accessibilityRole: 'button',
      accessibilityLabel: 'Thursday, February 15, 2024',
      accessibilityState: { selected: true, disabled: false },
    });
    expect(getByTestId(`${id}-day-2024-02-09`).props.accessibilityState).toEqual({ selected: false, disabled: true });
  });

  it('should label the month and year cells with the full names', () => {
    const { getByTestId } = render(<DatePicker mode="month" value={d(2024, 1, 15)} />);

    expect(getByTestId(`${id}-month-1`).props).toMatchObject({
      accessibilityLabel: 'February 2024',
      accessibilityState: { selected: true, disabled: false },
    });
    expect(getByTestId(`${id}-month-1`).props.hitSlop).toBeDefined();
  });

  it('should grow the navigation arrows to a 44pt touch target', () => {
    const { getByTestId } = render(<DatePicker value={d(2024, 1, 15)} />);
    const arrow = getByTestId(`${id}-next`);
    const { width, height } = style(arrow);
    const { top, bottom, left, right } = arrow.props.hitSlop;

    expect(width + left + right).toBeGreaterThanOrEqual(44);
    expect(height + top + bottom).toBeGreaterThanOrEqual(44);
  });

  it('should keep the chevrons pointing outwards in LTR and mirror them in RTL', () => {
    const ltr = render(<DatePicker value={d(2024, 1, 15)} />);
    expect(ltr.getByTestId(`${id}-prev`).findByProps({ children: '‹' })).toBeTruthy();
    expect(ltr.getByTestId(`${id}-next`).findByProps({ children: '›' })).toBeTruthy();
    ltr.unmount();

    setRTL(true);
    const rtl = render(<DatePicker value={d(2024, 1, 15)} />);
    expect(rtl.getByTestId(`${id}-prev`).findByProps({ children: '›' })).toBeTruthy();
    expect(rtl.getByTestId(`${id}-next`).findByProps({ children: '‹' })).toBeTruthy();
  });

  it('should only re-render the changed day cells when the selection moves', () => {
    const formatSpy = jest.spyOn(require('../src/components/DateTimePicker/utils'), 'formatDate');
    const { getByTestId } = render(<DatePicker defaultValue={d(2024, 1, 15)} />);
    formatSpy.mockClear();

    fireEvent.press(getByTestId(`${id}-day-2024-02-20`));

    // 2 changed cells compute a test id and a label each, the other 27 stay memoized
    const dayCalls = formatSpy.mock.calls.filter(([, pattern]) => pattern === 'YYYY-MM-DD');
    expect(dayCalls.length).toBeLessThanOrEqual(4);
  });

  it('should label the modal actions and close on the escape gesture', () => {
    const onClose = jest.fn();
    const { getByTestId, UNSAFE_getAllByProps } = render(<DatePickerModal visible onClose={onClose} />);

    expect(getByTestId('date-picker-modal-test-id-cancel').props.hitSlop).toBeDefined();
    const modalRoot = UNSAFE_getAllByProps({ accessibilityViewIsModal: true })[0];
    act(() => modalRoot.props.onAccessibilityEscape());

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
