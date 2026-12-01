import React from 'react';
import { View } from 'react-native';
import { Text } from '../Typography';
import { PickerPalette, timePickerStyles as styles } from './DateTimePicker.styles';
import { TimePickerProps } from './DateTimePicker.types';
import { TimePickerState } from './useTimePickerState';
import { WheelColumn } from './Wheel';
import { getMinuteOptions, padZero, to24Hour } from './utils';

interface TimePickerWheelsProps
  extends Required<
    Pick<TimePickerProps, 'is24Hour' | 'minuteInterval' | 'disabled' | 'hourLabel' | 'minuteLabel' | 'amLabel' | 'pmLabel'>
  > {
  state: TimePickerState;
  palette: PickerPalette;
  testID: string;
}

const getHourOptions = (is24Hour: boolean) =>
  is24Hour
    ? Array.from({ length: 24 }, (_, h) => ({ label: padZero(h), value: h }))
    : Array.from({ length: 12 }, (_, h) => ({ label: String(h + 1), value: h + 1 }));

/** iOS display of the time picker: one scrolling wheel per field. */
export const TimePickerWheels = ({
  state,
  palette,
  testID,
  is24Hour,
  minuteInterval,
  disabled,
  hourLabel,
  minuteLabel,
  amLabel,
  pmLabel,
}: TimePickerWheelsProps) => {
  const { hour24, hour12, minute, period, commit, setPeriod } = state;
  const minuteOptions = getMinuteOptions(minuteInterval).map(m => ({ label: padZero(m), value: m }));
  const textStyle = { ...styles.wheelText, color: palette.text, fontFamily: palette.fontFamily };
  const common = { selectionColor: palette.selection, textStyle, disabled };

  return (
    <View style={styles.wheelRow}>
      <WheelColumn
        {...common}
        testID={`${testID}-hour`}
        accessibilityLabel={hourLabel}
        width={72}
        loop
        options={getHourOptions(is24Hour)}
        selectedIndex={is24Hour ? hour24 : hour12 - 1}
        onSelect={index => commit(is24Hour ? index : to24Hour(index + 1, period), minute)}
      />
      <Text style={[styles.wheelColon, { color: palette.text }]}>:</Text>
      <WheelColumn
        {...common}
        testID={`${testID}-minute`}
        accessibilityLabel={minuteLabel}
        width={72}
        loop
        options={minuteOptions}
        selectedIndex={minuteOptions.findIndex(option => option.value === minute)}
        onSelect={index => commit(hour24, minuteOptions[index].value)}
      />
      {is24Hour ? null : (
        <WheelColumn
          {...common}
          testID={`${testID}-period`}
          accessibilityLabel="AM/PM"
          width={80}
          options={[
            { label: amLabel, value: 0 },
            { label: pmLabel, value: 1 },
          ]}
          selectedIndex={period === 'AM' ? 0 : 1}
          onSelect={index => setPeriod(index === 0 ? 'AM' : 'PM')}
        />
      )}
    </View>
  );
};
