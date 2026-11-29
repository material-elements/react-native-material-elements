import React from 'react';
import { Pressable, View } from 'react-native';
import { DatePickerLabel } from './DatePickerLabel';
import { getDisabledOpacity, getPressedStyle, GRID_ITEM_HIT_SLOP } from './DatePicker.utils';
import { datePickerStyles as styles, PickerPalette } from './DateTimePicker.styles';

export interface DatePickerGridItem {
  key: string;
  label: string;
  /** Spoken instead of `label` when it is not descriptive enough (shortened month names) */
  accessibilityLabel?: string;
  selected: boolean;
  disabled: boolean;
  onPress: () => void;
}

interface DatePickerGridProps {
  items: DatePickerGridItem[];
  palette: PickerPalette;
  isIOS: boolean;
  disabled: boolean;
  testID: string;
}

/** Three column grid used for the month and year lists. */
export const DatePickerGrid = ({ items, palette, isIOS, disabled, testID }: DatePickerGridProps) => {
  const pressedStyle = getPressedStyle(isIOS);

  return (
    <View style={styles.grid}>
      {items.map(item => (
        <View key={item.key} style={styles.gridCell}>
          <Pressable
            testID={`${testID}-${item.key}`}
            accessibilityRole="button"
            accessibilityLabel={item.accessibilityLabel ?? item.label}
            accessibilityState={{ selected: item.selected, disabled: item.disabled || disabled }}
            disabled={item.disabled || disabled}
            hitSlop={GRID_ITEM_HIT_SLOP}
            onPress={item.onPress}
            style={state => [
              styles.gridItem,
              pressedStyle(state),
              item.selected && { backgroundColor: palette.accent },
              (item.disabled || disabled) && { opacity: getDisabledOpacity(isIOS) },
            ]}>
            <DatePickerLabel palette={palette} style={[item.selected && { color: palette.onAccent, fontWeight: '600' }]}>
              {item.label}
            </DatePickerLabel>
          </Pressable>
        </View>
      ))}
    </View>
  );
};
