import React, { useMemo } from 'react';
import { View } from 'react-native';
import { IOS_DISABLED_OPACITY, useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { DatePickerDays } from './DatePickerDays';
import { DatePickerGrid } from './DatePickerGrid';
import { DatePickerHeader, DatePickerNavigation } from './DatePickerHeader';
import { DatePickerWheels } from './DatePickerWheels';
import { shortName, YEARS_PER_PAGE } from './DatePicker.utils';
import { datePickerStyles as styles, getPickerPalette } from './DateTimePicker.styles';
import { DatePickerProps } from './DateTimePicker.types';
import { useDatePickerState } from './useDatePickerState';
import { DEFAULT_MONTH_NAMES } from './utils';

export const DatePicker = React.forwardRef<View, DatePickerProps>(
  (
    {
      value,
      defaultValue,
      onChange,
      minimumDate,
      maximumDate,
      mode = 'date',
      firstDayOfWeek = 0,
      monthNames,
      dayNames,
      display = 'calendar',
      headerTitle = 'Select date',
      disabled = false,
      design,
      style,
      sx,
      testID = 'date-picker-test-id',
    },
    ref,
  ) => {
    const themeColors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const isIOS = useDesign(design) === 'ios';
    const disabledOpacity = isIOS ? IOS_DISABLED_OPACITY : 0.6;
    const palette = useMemo(() => getPickerPalette(isIOS, themeColors, iosColors), [isIOS, themeColors, iosColors]);
    const names = useMemo(() => ({ monthNames, dayNames }), [monthNames, dayNames]);
    const months = monthNames?.length === 12 ? monthNames : DEFAULT_MONTH_NAMES;

    const state = useDatePickerState({ value, defaultValue, onChange, minimumDate, maximumDate, mode });
    const { range, today, baseView, selected, view, cursor, yearPage } = state;

    const renderMonths = () => (
      <DatePickerGrid
        palette={palette}
        isIOS={isIOS}
        disabled={disabled}
        testID={testID}
        items={months.map((name, index) => ({
          key: `month-${index}`,
          label: shortName(name),
          accessibilityLabel: `${name} ${cursor.getFullYear()}`,
          selected: !!selected && selected.getFullYear() === cursor.getFullYear() && selected.getMonth() === index,
          disabled: state.isMonthDisabled(cursor.getFullYear(), index),
          onPress: () => state.pickMonth(index),
        }))}
      />
    );

    const renderYears = () => (
      <DatePickerGrid
        palette={palette}
        isIOS={isIOS}
        disabled={disabled}
        testID={testID}
        items={Array.from({ length: YEARS_PER_PAGE }, (_, index) => {
          const year = yearPage + index;
          return {
            key: `year-${year}`,
            label: String(year),
            selected: selected?.getFullYear() === year,
            disabled: state.isYearDisabled(year),
            onPress: () => state.pickYear(year),
          };
        })}
      />
    );

    const navigationTitle =
      view === 'day'
        ? `${months[cursor.getMonth()]} ${cursor.getFullYear()}`
        : view === 'month'
        ? `${cursor.getFullYear()}`
        : `${yearPage} – ${yearPage + YEARS_PER_PAGE - 1}`;

    const useWheels = isIOS && display === 'wheel';

    return (
      <View
        ref={ref}
        testID={testID}
        style={[
          styles.container,
          isIOS ? styles.iosContainer : styles.materialContainer,
          { backgroundColor: palette.surface },
          disabled && { opacity: disabledOpacity },
          sx && generateElementStyles(sx),
          style,
        ]}>
        {useWheels ? (
          <DatePickerWheels
            mode={mode}
            palette={palette}
            disabled={disabled}
            months={months}
            selected={selected}
            today={today}
            minimumDate={range.minimumDate}
            maximumDate={range.maximumDate}
            testID={testID}
            onChangeParts={state.commitParts}
          />
        ) : (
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
              title={navigationTitle}
              testID={testID}
              isPrevDisabled={state.isPrevDisabled()}
              isNextDisabled={state.isNextDisabled()}
              onTitlePress={state.onTitlePress}
              onStep={state.step}
            />
            {view === 'day' ? (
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
            ) : view === 'month' ? (
              renderMonths()
            ) : (
              renderYears()
            )}
          </>
        )}
      </View>
    );
  },
);

DatePicker.displayName = 'DatePicker';
