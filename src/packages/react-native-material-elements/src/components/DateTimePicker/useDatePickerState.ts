import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DatePickerProps } from './DateTimePicker.types';
import { PickerView, startOfMonth, YEARS_PER_PAGE } from './DatePicker.utils';
import {
  addMonths,
  clampDate,
  getDaysInMonth,
  isDateDisabled,
  isSameMonth,
  isValidDate,
  normalizeDateRange,
  startOfDay,
} from './utils';

type StateProps = Pick<DatePickerProps, 'value' | 'defaultValue' | 'onChange' | 'minimumDate' | 'maximumDate' | 'mode'>;

/** Owns the value, the visible month / year page and the navigation of the `DatePicker`. */
export const useDatePickerState = ({ value, defaultValue, onChange, minimumDate, maximumDate, mode = 'date' }: StateProps) => {
  const range = useMemo(() => normalizeDateRange(minimumDate, maximumDate), [minimumDate, maximumDate]);
  const today = startOfDay(new Date());
  const baseView: PickerView = mode === 'year' ? 'year' : mode === 'month' ? 'month' : 'day';

  const isControlled = value !== undefined;
  const [innerValue, setInnerValue] = useState(defaultValue);
  const rawValue = isControlled ? value : innerValue;
  const selected = isValidDate(rawValue) ? rawValue : null;
  const selectedTime = selected?.getTime();

  const [view, setView] = useState<PickerView>(baseView);
  const [cursor, setCursor] = useState(() => startOfMonth(selected ?? clampDate(today, range.minimumDate, range.maximumDate)));
  const [yearPage, setYearPage] = useState(() => cursor.getFullYear() - 4);

  // Keeps the commit handlers stable so the memoized calendar cells do not re-render on every selection
  const latest = useRef({ selected, range, isControlled, onChange, cursor, mode, baseView });
  latest.current = { selected, range, isControlled, onChange, cursor, mode, baseView };

  useEffect(() => setView(baseView), [baseView]);

  useEffect(() => {
    if (selectedTime !== undefined) {
      const date = new Date(selectedTime);
      setCursor(prev => (isSameMonth(prev, date) ? prev : startOfMonth(date)));
    }
  }, [selectedTime]);

  const commit = useCallback((next: Date) => {
    if (!latest.current.isControlled) {
      setInnerValue(next);
    }
    latest.current.onChange?.(next);
  }, []);

  // Builds a date from its parts, reducing the day to fit the month, keeping the time of the current value
  const commitParts = useCallback(
    (year: number, month: number, day: number) => {
      const { selected: current, range: currentRange } = latest.current;
      const safeDay = Math.min(day, getDaysInMonth(year, month));
      commit(
        clampDate(
          new Date(year, month, safeDay, current?.getHours() ?? 0, current?.getMinutes() ?? 0, current?.getSeconds() ?? 0),
          currentRange.minimumDate,
          currentRange.maximumDate,
        ),
      );
    },
    [commit],
  );

  const onTitlePress = () => {
    if (view === 'year') {
      setView(baseView);
    } else {
      setYearPage(cursor.getFullYear() - 4);
      setView('year');
    }
  };

  const pickYear = useCallback(
    (year: number) => {
      const { selected: current, range: currentRange, cursor: currentCursor, mode: currentMode, baseView: base } = latest.current;
      if (currentMode === 'year') {
        commitParts(year, current?.getMonth() ?? currentCursor.getMonth(), current?.getDate() ?? 1);
        return;
      }
      setCursor(
        startOfMonth(clampDate(new Date(year, currentCursor.getMonth(), 1), currentRange.minimumDate, currentRange.maximumDate)),
      );
      setView(base);
    },
    [commitParts],
  );

  const pickMonth = useCallback(
    (month: number) => {
      const { selected: current, cursor: currentCursor } = latest.current;
      commitParts(currentCursor.getFullYear(), month, current?.getDate() ?? 1);
    },
    [commitParts],
  );

  const step = (direction: 1 | -1) => {
    if (view === 'day') {
      setCursor(addMonths(cursor, direction));
    } else if (view === 'month') {
      setCursor(addMonths(cursor, direction * 12));
    } else {
      setYearPage(page => page + direction * YEARS_PER_PAGE);
    }
  };

  const minYear = range.minimumDate?.getFullYear();
  const maxYear = range.maximumDate?.getFullYear();

  const isYearDisabled = (year: number) => (minYear !== undefined && year < minYear) || (maxYear !== undefined && year > maxYear);

  const isMonthDisabled = (year: number, month: number) =>
    isDateDisabled(new Date(year, month, getDaysInMonth(year, month)), range.minimumDate, undefined) ||
    isDateDisabled(new Date(year, month, 1), undefined, range.maximumDate);

  const isPrevDisabled = () => {
    if (view === 'day') {
      return isDateDisabled(new Date(cursor.getFullYear(), cursor.getMonth(), 0), range.minimumDate, undefined);
    }
    return minYear !== undefined && (view === 'month' ? cursor.getFullYear() <= minYear : yearPage <= minYear);
  };

  const isNextDisabled = () => {
    if (view === 'day') {
      return isDateDisabled(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1), undefined, range.maximumDate);
    }
    return (
      maxYear !== undefined && (view === 'month' ? cursor.getFullYear() >= maxYear : yearPage + YEARS_PER_PAGE - 1 >= maxYear)
    );
  };

  return {
    range,
    today,
    baseView,
    selected,
    view,
    cursor,
    yearPage,
    commitParts,
    onTitlePress,
    pickYear,
    pickMonth,
    step,
    isYearDisabled,
    isMonthDisabled,
    isPrevDisabled,
    isNextDisabled,
  };
};
