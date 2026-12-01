import React from 'react';
import { Pressable, View } from 'react-native';
import { DatePickerLabel } from './DatePickerLabel';
import { getDisabledOpacity, getPressedStyle, GRID_ITEM_HIT_SLOP } from './DatePicker.utils';
import { datePickerStyles as styles, PickerPalette } from './DateTimePicker.styles';

export interface DatePickerGridItem {
  key: string;
  value: number;
  label: string;
  /** Spoken instead of `label` when it is not descriptive enough (shortened month names) */
  accessibilityLabel?: string;
  selected: boolean;
  disabled: boolean;
}

interface DatePickerGridProps {
  items: DatePickerGridItem[];
  palette: PickerPalette;
  isIOS: boolean;
  disabled: boolean;
  testID: string;
  onSelect: (value: number) => void;
}

interface GridCellProps extends Omit<DatePickerGridItem, 'key'> {
  itemKey: string;
  palette: PickerPalette;
  isIOS: boolean;
  testID: string;
  onSelect: (value: number) => void;
}

const GridCell = React.memo(
  ({ itemKey, value, label, accessibilityLabel, selected, disabled, palette, isIOS, testID, onSelect }: GridCellProps) => {
    const pressedStyle = getPressedStyle(isIOS);

    return (
      <View style={styles.gridCell}>
        <Pressable
          testID={`${testID}-${itemKey}`}
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel ?? label}
          accessibilityState={{ selected, disabled }}
          disabled={disabled}
          hitSlop={GRID_ITEM_HIT_SLOP}
          onPress={() => onSelect(value)}
          style={state => [
            styles.gridItem,
            pressedStyle(state),
            selected && { backgroundColor: palette.accent },
            disabled && { opacity: getDisabledOpacity(isIOS) },
          ]}>
          <DatePickerLabel palette={palette} style={[selected && styles.selectedText, selected && { color: palette.onAccent }]}>
            {label}
          </DatePickerLabel>
        </Pressable>
      </View>
    );
  },
);

GridCell.displayName = 'GridCell';

/** Three column grid used for the month and year lists. */
export const DatePickerGrid = ({ items, palette, isIOS, disabled, testID, onSelect }: DatePickerGridProps) => (
  <View style={styles.grid}>
    {items.map(({ key, ...item }) => (
      <GridCell
        key={key}
        itemKey={key}
        {...item}
        disabled={item.disabled || disabled}
        palette={palette}
        isIOS={isIOS}
        testID={testID}
        onSelect={onSelect}
      />
    ))}
  </View>
);
