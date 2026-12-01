import React, { useMemo } from 'react';
import { DatePickerDays } from './DatePickerDays';
import { DatePickerGrid } from './DatePickerGrid';
import { DatePickerHeader, DatePickerNavigation } from './DatePickerHeader';
import { shortName, YEARS_PER_PAGE } from './DatePicker.utils';
import { PickerPalette } from './DateTimePicker.styles';
import { DatePickerProps } from './DateTimePicker.types';
import { useDatePickerState } from './useDatePickerState';

type PickerState = ReturnType<typeof useDatePickerState>;

interface DatePickerCalendarProps
  extends Required<Pick<DatePickerProps, 'mode' | 'firstDayOfWeek' | 'headerTitle' | 'disabled'>>,
    Pick<DatePickerProps, 'dayNames' | 'monthNames'> {
  state: PickerState;
  months: string[];
  palette: PickerPalette;
  isIOS: boolean;
  testID: string;
}

type PanelProps = Pick<DatePickerCalendarProps, 'state' | 'months' | 'palette' | 'isIOS' | 'disabled' | 'testID'>;

const MonthsPanel = ({ state, months, palette, isIOS, disabled, testID }: PanelProps) => {
  const { selected, cursor, isMonthDisabled, pickMonth } = state;
  const year = cursor.getFullYear();
  const items = months.map((name, index) => ({
    key: `month-${index}`,
    value: index,
    label: shortName(name),
    accessibilityLabel: `${name} ${year}`,
    selected: !!selected && selected.getFullYear() === year && selected.getMonth() === index,
    disabled: isMonthDisabled(year, index),
  }));

  return (
    <DatePickerGrid palette={palette} isIOS={isIOS} disabled={disabled} testID={testID} items={items} onSelect={pickMonth} />
  );
};

const YearsPanel = ({ state, palette, isIOS, disabled, testID }: Omit<PanelProps, 'months'>) => {
  const { selected, yearPage, isYearDisabled, pickYear } = state;
  const items = Array.from({ length: YEARS_PER_PAGE }, (_, index) => {
    const year = yearPage + index;
    return {
      key: `year-${year}`,
      value: year,
      label: String(year),
      selected: selected?.getFullYear() === year,
      disabled: isYearDisabled(year),
    };
  });

  return <DatePickerGrid palette={palette} isIOS={isIOS} disabled={disabled} testID={testID} items={items} onSelect={pickYear} />;
};

const getNavigationTitle = ({
  view,
  months,
  cursor,
  yearPage,
}: Pick<PickerState, 'view' | 'cursor' | 'yearPage'> & { months: string[] }) => {
  if (view === 'day') {
    return `${months[cursor.getMonth()]} ${cursor.getFullYear()}`;
  }
  return view === 'month' ? `${cursor.getFullYear()}` : `${yearPage} – ${yearPage + YEARS_PER_PAGE - 1}`;
};

/** Header, navigation and the day / month / year panel of the calendar display. */
export const DatePickerCalendar = ({
  state,
  mode,
  months,
  firstDayOfWeek,
  headerTitle,
  dayNames,
  monthNames,
  palette,
  isIOS,
  disabled,
  testID,
}: DatePickerCalendarProps) => {
  const { range, today, baseView, selected, view, cursor, yearPage } = state;
  const names = useMemo(() => ({ monthNames, dayNames }), [monthNames, dayNames]);
  const panelProps = { state, palette, isIOS, disabled, testID };

  return (
    <>
      {isIOS || !headerTitle ? null : (
        <DatePickerHeader
          palette={palette}
          mode={mode}
          headerTitle={headerTitle}
          selected={selected}
          names={names}
          testID={testID}
        />
      )}
      <DatePickerNavigation
        palette={palette}
        isIOS={isIOS}
        disabled={disabled}
        view={view}
        baseView={baseView}
        title={getNavigationTitle({ view, months, cursor, yearPage })}
        testID={testID}
        isPrevDisabled={state.isPrevDisabled()}
        isNextDisabled={state.isNextDisabled()}
        onTitlePress={state.onTitlePress}
        onStep={state.step}
      />
      {view === 'day' && (
        <DatePickerDays
          year={cursor.getFullYear()}
          month={cursor.getMonth()}
          firstDayOfWeek={firstDayOfWeek}
          dayNames={dayNames}
          names={names}
          palette={palette}
          isIOS={isIOS}
          disabled={disabled}
          selected={selected}
          today={today}
          minimumDate={range.minimumDate}
          maximumDate={range.maximumDate}
          testID={testID}
          onSelectDay={state.commitParts}
        />
      )}
      {view === 'month' && <MonthsPanel {...panelProps} months={months} />}
      {view === 'year' && <YearsPanel {...panelProps} />}
    </>
  );
};
