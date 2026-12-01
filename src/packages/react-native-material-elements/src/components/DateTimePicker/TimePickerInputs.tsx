import React from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { IOS_PRESSED_OPACITY } from '../../libraries';
import { Text } from '../Typography';
import { PickerPalette, timePickerStyles as styles } from './DateTimePicker.styles';
import { TimePickerProps } from './DateTimePicker.types';
import { TimeField, TimePickerState } from './useTimePickerState';
import { padZero } from './utils';

interface TimeInputProps {
  field: TimeField;
  text: string;
  caption: string;
  state: TimePickerState;
  palette: PickerPalette;
  disabled: boolean;
  testID: string;
}

const TimeInput = ({ field, text, caption, state, palette, disabled, testID }: TimeInputProps) => {
  const { drafts, setDraft, setFocused, commitField, adjust } = state;
  const isFocused = state.focused === field;
  const borderColor = isFocused ? palette.accent : 'transparent';

  return (
    <View style={styles.inputBlock}>
      <TextInput
        testID={`${testID}-${field}-input`}
        accessibilityLabel={caption}
        accessibilityRole="adjustable"
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={event => adjust(field, event.nativeEvent.actionName)}
        editable={!disabled}
        keyboardType="number-pad"
        maxLength={2}
        selectTextOnFocus
        value={drafts[field] ?? text}
        onFocus={() => setFocused(field)}
        onChangeText={next => setDraft(field, next.replace(/\D/g, '').slice(0, 2))}
        onEndEditing={() => commitField(field)}
        style={[
          styles.input,
          {
            color: isFocused ? palette.onSelection : palette.text,
            backgroundColor: isFocused ? palette.accent + '33' : palette.selection,
            borderColor,
          },
        ]}
      />
      <Text style={[styles.inputLabel, { color: palette.secondaryText }]}>{caption}</Text>
    </View>
  );
};

interface PeriodOptionProps {
  option: 'AM' | 'PM';
  label: string;
  isSelected: boolean;
  palette: PickerPalette;
  disabled: boolean;
  testID: string;
  onPress: (option: 'AM' | 'PM') => void;
}

const PeriodOption = ({ option, label, isSelected, palette, disabled, testID, onPress }: PeriodOptionProps) => (
  <Pressable
    testID={`${testID}-${option.toLowerCase()}`}
    accessibilityRole="button"
    accessibilityLabel={label}
    accessibilityState={{ selected: isSelected, disabled }}
    disabled={disabled}
    onPress={() => onPress(option)}
    style={({ pressed }) => [
      styles.periodOption,
      isSelected && { backgroundColor: palette.selection },
      pressed && { opacity: IOS_PRESSED_OPACITY * 2 },
    ]}>
    <Text style={[styles.periodText, { color: isSelected ? palette.onSelection : palette.secondaryText }]}>{label}</Text>
  </Pressable>
);

interface TimePickerInputsProps
  extends Required<Pick<TimePickerProps, 'is24Hour' | 'disabled' | 'hourLabel' | 'minuteLabel' | 'amLabel' | 'pmLabel'>> {
  state: TimePickerState;
  palette: PickerPalette;
  testID: string;
}

/** Material display of the time picker: hour and minute inputs with the AM / PM toggle. */
export const TimePickerInputs = ({
  state,
  palette,
  testID,
  is24Hour,
  disabled,
  hourLabel,
  minuteLabel,
  amLabel,
  pmLabel,
}: TimePickerInputsProps) => {
  const common = { state, palette, disabled, testID };
  const periodProps = { palette, disabled, testID, onPress: state.setPeriod };

  return (
    <View style={styles.inputsRow}>
      <TimeInput {...common} field="hour" text={padZero(is24Hour ? state.hour24 : state.hour12)} caption={hourLabel} />
      <Text style={[styles.colon, { color: palette.text }]}>:</Text>
      <TimeInput {...common} field="minute" text={padZero(state.minute)} caption={minuteLabel} />
      {is24Hour ? null : (
        <View style={[styles.period, { borderColor: palette.outline }]}>
          <PeriodOption {...periodProps} option="AM" label={amLabel} isSelected={state.period === 'AM'} />
          <View style={[styles.periodDivider, { backgroundColor: palette.outline }]} />
          <PeriodOption {...periodProps} option="PM" label={pmLabel} isSelected={state.period === 'PM'} />
        </View>
      )}
    </View>
  );
};
