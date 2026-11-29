import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { IOSColors } from '../../libraries';
import { Theme } from '../../libraries/types';
import { getCheckboxBoxStyles, getCheckboxColors, styles } from './DataTable.styles';

interface DataTableCheckboxProps {
  checked: boolean | 'mixed';
  disabled?: boolean;
  accessibilityLabel: string;
  testID: string;
  isIOS: boolean;
  colors: Theme;
  iosColors: IOSColors;
  onPress: () => void;
}

export const DataTableCheckbox = ({
  checked,
  disabled,
  accessibilityLabel,
  testID,
  isIOS,
  colors,
  iosColors,
  onPress,
}: DataTableCheckboxProps) => {
  const palette = getCheckboxColors({ colors, iosColors, isIOS });
  const filled = checked !== false;

  return (
    <Pressable
      testID={testID}
      accessibilityRole="checkbox"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked, disabled: !!disabled }}
      disabled={disabled}
      hitSlop={12}
      onPress={onPress}>
      <View style={[styles.checkbox, getCheckboxBoxStyles({ isIOS, filled, palette })]}>
        {filled && <Text style={[styles.checkboxGlyph, { color: palette.glyph }]}>{checked === 'mixed' ? '–' : '✓'}</Text>}
      </View>
    </Pressable>
  );
};
