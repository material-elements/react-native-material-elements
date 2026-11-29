import React, { useMemo } from 'react';
import { View } from 'react-native';
import { WHEEL_YEAR_SPAN } from './DatePicker.utils';
import { datePickerStyles as styles, PickerPalette } from './DateTimePicker.styles';
import { DatePickerMode } from './DateTimePicker.types';
import { WheelColumn } from './Wheel';
import { clampDate, getDaysInMonth } from './utils';

interface DatePickerWheelsProps {
  mode: DatePickerMode;
  palette: PickerPalette;
  disabled: boolean;
  months: string[];
  selected: Date | null;
  today: Date;
  minimumDate?: Date | null;
  maximumDate?: Date | null;
  testID: string;
  onChangeParts: (year: number, month: number, day: number) => void;
}

/** iOS wheel layout of the `DatePicker`. */
export const DatePickerWheels = ({
  mode,
  palette,
  disabled,
  months,
  selected,
  today,
  minimumDate,
  maximumDate,
  testID,
  onChangeParts,
}: DatePickerWheelsProps) => {
  const base = selected ?? clampDate(today, minimumDate, maximumDate);
  const year = base.getFullYear();
  const month = base.getMonth();
  const firstYear = Math.min(minimumDate?.getFullYear() ?? today.getFullYear() - WHEEL_YEAR_SPAN, year);
  const lastYear = Math.max(maximumDate?.getFullYear() ?? today.getFullYear() + WHEEL_YEAR_SPAN, year);

  const yearOptions = useMemo(
    () => Array.from({ length: lastYear - firstYear + 1 }, (_, i) => ({ label: String(firstYear + i), value: firstYear + i })),
    [firstYear, lastYear],
  );
  const monthOptions = useMemo(() => months.map((name, index) => ({ label: name, value: index })), [months]);
  const daysInMonth = getDaysInMonth(year, month);
  const dayOptions = useMemo(
    () => Array.from({ length: daysInMonth }, (_, i) => ({ label: String(i + 1), value: i + 1 })),
    [daysInMonth],
  );

  const textStyle = { color: palette.text, fontSize: 20, fontFamily: palette.fontFamily };
  const common = { selectionColor: palette.selection, textStyle, disabled };

  return (
    <View style={styles.wheels}>
      {mode !== 'year' && (
        <WheelColumn
          {...common}
          testID={`${testID}-wheel-month`}
          accessibilityLabel="Month"
          width={mode === 'date' ? 140 : 160}
          options={monthOptions}
          selectedIndex={month}
          loop
          onSelect={index => onChangeParts(year, index, base.getDate())}
        />
      )}
      {mode === 'date' && (
        <WheelColumn
          {...common}
          testID={`${testID}-wheel-day`}
          accessibilityLabel="Day"
          width={60}
          options={dayOptions}
          selectedIndex={base.getDate() - 1}
          onSelect={index => onChangeParts(year, month, index + 1)}
        />
      )}
      <WheelColumn
        {...common}
        testID={`${testID}-wheel-year`}
        accessibilityLabel="Year"
        width={mode === 'year' ? 160 : 90}
        options={yearOptions}
        selectedIndex={year - firstYear}
        onSelect={index => onChangeParts(firstYear + index, month, base.getDate())}
      />
    </View>
  );
};
