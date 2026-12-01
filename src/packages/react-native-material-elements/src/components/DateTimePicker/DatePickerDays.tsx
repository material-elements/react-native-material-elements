import React, { useCallback, useMemo } from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '../Typography';
import { DatePickerLabel } from './DatePickerLabel';
import { firstChar, getDisabledOpacity, getPressedStyle } from './DatePicker.utils';
import { datePickerStyles as styles, PickerPalette } from './DateTimePicker.styles';
import { formatDate, FormatDateOptions, getMonthMatrix, getWeekdayNames, isDateDisabled, isSameDay } from './utils';

interface DayCellProps {
  date: Date;
  names: FormatDateOptions;
  palette: PickerPalette;
  isIOS: boolean;
  isSelected: boolean;
  isToday: boolean;
  isDisabled: boolean;
  testID: string;
  onSelect: (date: Date) => void;
}

const DayCell = React.memo(({ date, names, palette, isIOS, isSelected, isToday, isDisabled, testID, onSelect }: DayCellProps) => {
  const pressedStyle = getPressedStyle(isIOS);

  return (
    <Pressable
      testID={`${testID}-day-${formatDate(date, 'YYYY-MM-DD')}`}
      accessibilityRole="button"
      accessibilityLabel={formatDate(date, 'dddd, MMMM D, YYYY', names)}
      accessibilityState={{ selected: isSelected, disabled: isDisabled }}
      disabled={isDisabled}
      onPress={() => onSelect(date)}
      style={state => [styles.dayCell, pressedStyle(state), isDisabled && { opacity: getDisabledOpacity(isIOS) }]}>
      <View
        style={[
          styles.day,
          isSelected && { backgroundColor: palette.accent },
          isToday && !isSelected && [styles.todayDay, { borderColor: palette.accent }],
        ]}>
        <DatePickerLabel
          palette={palette}
          style={[
            isIOS ? styles.iosDayText : styles.dayText,
            isToday && { color: palette.accent },
            isSelected && styles.selectedText,
            isSelected && { color: palette.onAccent },
          ]}>
          {date.getDate()}
        </DatePickerLabel>
      </View>
    </Pressable>
  );
});

DayCell.displayName = 'DayCell';

interface DatePickerDaysProps {
  year: number;
  month: number;
  firstDayOfWeek: number;
  dayNames?: string[];
  names: FormatDateOptions;
  palette: PickerPalette;
  isIOS: boolean;
  disabled: boolean;
  selected: Date | null;
  today: Date;
  minimumDate?: Date | null;
  maximumDate?: Date | null;
  testID: string;
  onSelectDay: (year: number, month: number, day: number) => void;
}

/** Weekday row and the day grid of a month. The grid is memoized so selecting a day only re-renders the affected cells. */
export const DatePickerDays = ({
  year,
  month,
  firstDayOfWeek,
  dayNames,
  names,
  palette,
  isIOS,
  disabled,
  selected,
  today,
  minimumDate,
  maximumDate,
  testID,
  onSelectDay,
}: DatePickerDaysProps) => {
  const matrix = useMemo(() => getMonthMatrix(year, month, firstDayOfWeek), [year, month, firstDayOfWeek]);
  const weekdays = useMemo(() => getWeekdayNames(firstDayOfWeek, dayNames), [firstDayOfWeek, dayNames]);
  const onSelect = useCallback((date: Date) => onSelectDay(date.getFullYear(), date.getMonth(), date.getDate()), [onSelectDay]);

  return (
    <View>
      <View style={styles.weekRow}>
        {weekdays.map((name, index) => (
          <Text
            key={`${name}-${index}`}
            style={[styles.weekday, { color: palette.secondaryText, fontFamily: palette.fontFamily }]}>
            {firstChar(name)}
          </Text>
        ))}
      </View>
      {matrix.map((week, weekIndex) => (
        <View key={weekIndex} style={styles.weekRowDays}>
          {week.map((date, dayIndex) =>
            date ? (
              <DayCell
                key={dayIndex}
                date={date}
                names={names}
                palette={palette}
                isIOS={isIOS}
                isSelected={isSameDay(date, selected)}
                isToday={isSameDay(date, today)}
                isDisabled={isDateDisabled(date, minimumDate, maximumDate) || disabled}
                testID={testID}
                onSelect={onSelect}
              />
            ) : (
              <View key={`empty-${dayIndex}`} style={styles.dayCell} />
            ),
          )}
        </View>
      ))}
    </View>
  );
};
