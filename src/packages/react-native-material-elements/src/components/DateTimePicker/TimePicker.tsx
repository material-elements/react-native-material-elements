import React, { useMemo, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { IOS_DISABLED_OPACITY, IOS_PRESSED_OPACITY, useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { Text } from '../Typography';
import { getPickerPalette, timePickerStyles as styles } from './DateTimePicker.styles';
import { TimePickerProps } from './DateTimePicker.types';
import { WheelColumn } from './Wheel';
import { getMinuteOptions, isValidDate, padZero, setTime, snapMinute, stepHour, stepMinute, to12Hour, to24Hour } from './utils';

type Field = 'hour' | 'minute';

export const TimePicker = React.forwardRef<View, TimePickerProps>(
  (
    {
      value,
      defaultValue,
      onChange,
      is24Hour = false,
      minuteInterval = 1,
      disabled = false,
      title = 'Select time',
      hourLabel = 'Hour',
      minuteLabel = 'Minute',
      amLabel = 'AM',
      pmLabel = 'PM',
      design,
      style,
      sx,
      testID = 'time-picker-test-id',
    },
    ref,
  ) => {
    const themeColors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const isIOS = useDesign(design) === 'ios';
    const palette = useMemo(() => getPickerPalette(isIOS, themeColors, iosColors), [isIOS, themeColors, iosColors]);

    const isControlled = value !== undefined;
    const [innerValue, setInnerValue] = useState<Date>(() => (isValidDate(defaultValue) ? defaultValue : new Date()));
    const [drafts, setDrafts] = useState<Partial<Record<Field, string>>>({});
    const [focused, setFocused] = useState<Field | null>(null);

    const date = isControlled && isValidDate(value) ? value : innerValue;
    const hour24 = date.getHours();
    const { hour: hour12, period } = to12Hour(hour24);
    const minute = snapMinute(date.getMinutes(), minuteInterval);

    const commit = (nextHour: number, nextMinute: number) => {
      const next = setTime(date, nextHour, snapMinute(nextMinute, minuteInterval));
      if (!isControlled) {
        setInnerValue(next);
      }
      onChange?.(next);
    };

    const setDraft = (field: Field, text: string | undefined) => setDrafts(prev => ({ ...prev, [field]: text }));

    const commitField = (field: Field) => {
      const parsed = parseInt(drafts[field] ?? '', 10);
      setDraft(field, undefined);
      setFocused(null);
      if (Number.isNaN(parsed)) {
        return;
      }
      if (field === 'minute') {
        commit(hour24, Math.min(Math.max(parsed, 0), 59));
      } else if (is24Hour) {
        commit(Math.min(Math.max(parsed, 0), 23), minute);
      } else {
        commit(to24Hour(Math.min(Math.max(parsed, 1), 12), period), minute);
      }
    };

    const adjust = (field: Field, actionName: string) => {
      const delta = actionName === 'increment' ? 1 : actionName === 'decrement' ? -1 : 0;
      if (!delta) {
        return;
      }
      if (field === 'hour') {
        commit(stepHour(hour24, delta, is24Hour), minute);
      } else {
        commit(hour24, stepMinute(minute, delta, minuteInterval));
      }
    };

    const setPeriod = (next: 'AM' | 'PM') => {
      if (next !== period) {
        commit(to24Hour(hour12, next), minute);
      }
    };

    const containerStyle = [
      styles.container,
      isIOS ? styles.iosContainer : styles.materialContainer,
      { backgroundColor: palette.surface },
      disabled && { opacity: isIOS ? IOS_DISABLED_OPACITY : 0.6 },
      sx && generateElementStyles(sx),
      style,
    ];

    if (isIOS) {
      const minuteOptions = getMinuteOptions(minuteInterval).map(m => ({ label: padZero(m), value: m }));
      const hourOptions = is24Hour
        ? Array.from({ length: 24 }, (_, h) => ({ label: padZero(h), value: h }))
        : Array.from({ length: 12 }, (_, h) => ({ label: String(h + 1), value: h + 1 }));
      const textStyle = { ...styles.wheelText, color: palette.text, fontFamily: palette.fontFamily };
      const common = { selectionColor: palette.selection, textStyle, disabled };

      return (
        <View ref={ref} testID={testID} style={containerStyle}>
          <View style={styles.wheelRow}>
            <WheelColumn
              {...common}
              testID={`${testID}-hour`}
              accessibilityLabel={hourLabel}
              width={72}
              loop
              options={hourOptions}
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
        </View>
      );
    }

    const renderInput = (field: Field, text: string, caption: string) => {
      const isFocused = focused === field;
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

    const periodOption = (option: 'AM' | 'PM', label: string) => {
      const isSelected = period === option;
      return (
        <Pressable
          key={option}
          testID={`${testID}-${option.toLowerCase()}`}
          accessibilityRole="button"
          accessibilityLabel={label}
          accessibilityState={{ selected: isSelected, disabled }}
          disabled={disabled}
          onPress={() => setPeriod(option)}
          style={({ pressed }) => [
            styles.periodOption,
            isSelected && { backgroundColor: palette.selection },
            pressed && { opacity: IOS_PRESSED_OPACITY * 2 },
          ]}>
          <Text style={[styles.periodText, { color: isSelected ? palette.onSelection : palette.secondaryText }]}>{label}</Text>
        </Pressable>
      );
    };

    return (
      <View ref={ref} testID={testID} style={containerStyle}>
        {title ? <Text style={[styles.title, { color: palette.secondaryText }]}>{title}</Text> : null}
        <View style={styles.inputsRow}>
          {renderInput('hour', padZero(is24Hour ? hour24 : hour12), hourLabel)}
          <Text style={[styles.colon, { color: palette.text }]}>:</Text>
          {renderInput('minute', padZero(minute), minuteLabel)}
          {is24Hour ? null : (
            <View style={[styles.period, { borderColor: palette.outline }]}>
              {periodOption('AM', amLabel)}
              <View style={[styles.periodDivider, { backgroundColor: palette.outline }]} />
              {periodOption('PM', pmLabel)}
            </View>
          )}
        </View>
      </View>
    );
  },
);

TimePicker.displayName = 'TimePicker';
