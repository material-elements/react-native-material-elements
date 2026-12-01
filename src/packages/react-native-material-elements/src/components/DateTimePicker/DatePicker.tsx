import React, { useMemo } from 'react';
import { View } from 'react-native';
import { IOS_DISABLED_OPACITY, useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { DatePickerCalendar } from './DatePickerCalendar';
import { DatePickerWheels } from './DatePickerWheels';
import { getPickerContainerStyles, getPickerPalette } from './DateTimePicker.styles';
import { DatePickerProps } from './DateTimePicker.types';
import { useDatePickerState } from './useDatePickerState';
import { DEFAULT_MONTH_NAMES } from './utils';

const resolveDatePickerProps = ({
  mode = 'date',
  firstDayOfWeek = 0,
  display = 'calendar',
  headerTitle = 'Select date',
  disabled = false,
  testID = 'date-picker-test-id',
}: DatePickerProps) => ({ mode, firstDayOfWeek, display, headerTitle, disabled, testID });

export const DatePicker = React.forwardRef<View, DatePickerProps>((props, ref) => {
  const { value, defaultValue, onChange, minimumDate, maximumDate, monthNames, dayNames, design, style, sx } = props;
  const { mode, firstDayOfWeek, display, headerTitle, disabled, testID } = resolveDatePickerProps(props);
  const themeColors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const isIOS = useDesign(design) === 'ios';
  const palette = useMemo(() => getPickerPalette(isIOS, themeColors, iosColors), [isIOS, themeColors, iosColors]);
  const months = monthNames?.length === 12 ? monthNames : DEFAULT_MONTH_NAMES;
  const state = useDatePickerState({ value, defaultValue, onChange, minimumDate, maximumDate, mode });
  const disabledStyle = disabled && { opacity: isIOS ? IOS_DISABLED_OPACITY : 0.6 };

  return (
    <View
      ref={ref}
      testID={testID}
      style={[
        getPickerContainerStyles({ isIOS, surface: palette.surface, disabledStyle }),
        sx && generateElementStyles(sx),
        style,
      ]}>
      {isIOS && display === 'wheel' ? (
        <DatePickerWheels
          mode={mode}
          palette={palette}
          disabled={disabled}
          months={months}
          selected={state.selected}
          today={state.today}
          minimumDate={state.range.minimumDate}
          maximumDate={state.range.maximumDate}
          testID={testID}
          onChangeParts={state.commitParts}
        />
      ) : (
        <DatePickerCalendar
          state={state}
          mode={mode}
          months={months}
          firstDayOfWeek={firstDayOfWeek}
          headerTitle={headerTitle}
          dayNames={dayNames}
          monthNames={monthNames}
          palette={palette}
          isIOS={isIOS}
          disabled={disabled}
          testID={testID}
        />
      )}
    </View>
  );
});

DatePicker.displayName = 'DatePicker';
