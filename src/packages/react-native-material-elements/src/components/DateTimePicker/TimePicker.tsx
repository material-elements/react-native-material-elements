import React, { useMemo } from 'react';
import { View } from 'react-native';
import { IOS_DISABLED_OPACITY, useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { Text } from '../Typography';
import { getPickerContainerStyles, getPickerPalette, timePickerStyles as styles } from './DateTimePicker.styles';
import { TimePickerProps } from './DateTimePicker.types';
import { TimePickerInputs } from './TimePickerInputs';
import { TimePickerWheels } from './TimePickerWheels';
import { useTimePickerState } from './useTimePickerState';

const resolveTimePickerProps = ({
  is24Hour = false,
  minuteInterval = 1,
  disabled = false,
  title = 'Select time',
  hourLabel = 'Hour',
  minuteLabel = 'Minute',
  amLabel = 'AM',
  pmLabel = 'PM',
  testID = 'time-picker-test-id',
}: TimePickerProps) => ({ is24Hour, minuteInterval, disabled, title, hourLabel, minuteLabel, amLabel, pmLabel, testID });

export const TimePicker = React.forwardRef<View, TimePickerProps>((props, ref) => {
  const { value, defaultValue, onChange, design, style, sx } = props;
  const resolved = resolveTimePickerProps(props);
  const { is24Hour, minuteInterval, disabled, title, testID } = resolved;
  const themeColors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const isIOS = useDesign(design) === 'ios';
  const palette = useMemo(() => getPickerPalette(isIOS, themeColors, iosColors), [isIOS, themeColors, iosColors]);
  const state = useTimePickerState({ value, defaultValue, onChange, is24Hour, minuteInterval });
  const disabledStyle = disabled && { opacity: isIOS ? IOS_DISABLED_OPACITY : 0.6 };
  const containerStyle = [
    ...getPickerContainerStyles({ isIOS, surface: palette.surface, disabledStyle, base: styles }),
    sx && generateElementStyles(sx),
    style,
  ];

  if (isIOS) {
    return (
      <View ref={ref} testID={testID} style={containerStyle}>
        <TimePickerWheels {...resolved} state={state} palette={palette} />
      </View>
    );
  }

  return (
    <View ref={ref} testID={testID} style={containerStyle}>
      {title ? <Text style={[styles.title, { color: palette.secondaryText }]}>{title}</Text> : null}
      <TimePickerInputs {...resolved} state={state} palette={palette} />
    </View>
  );
});

TimePicker.displayName = 'TimePicker';
