import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Theme } from '../../libraries/types';
import { getClearColor, StyleArgs, styles } from './Autocomplete.styles';
import { AutocompleteProps } from './Autocomplete.types';

interface GetEndAdornmentParams {
  styleArgs: StyleArgs;
  text: string;
  clearable: boolean;
  disabled: boolean;
  endIcon?: AutocompleteProps['endIcon'];
  testID: string;
  clearAccessibilityLabel: string;
  onClear: () => void;
}

const resolveEndIcon = (endIcon: AutocompleteProps['endIcon'], colors: Theme) =>
  typeof endIcon === 'function' ? endIcon(colors) : endIcon;

const canClear = ({ clearable, styleArgs, disabled, text }: GetEndAdornmentParams) =>
  clearable && !styleArgs.isIOS && !disabled && text.length > 0;

export const getAutocompleteEndAdornment = (params: GetEndAdornmentParams) => {
  const { styleArgs, endIcon, testID, clearAccessibilityLabel, onClear } = params;
  const resolvedEndIcon = resolveEndIcon(endIcon, styleArgs.colors);
  const showClear = canClear(params);

  if (!showClear && !resolvedEndIcon) {
    return undefined;
  }

  return (
    <View style={styles.adornments}>
      {showClear && (
        <Pressable
          testID={`${testID}-clear`}
          accessibilityRole="button"
          accessibilityLabel={clearAccessibilityLabel}
          hitSlop={8}
          onPress={onClear}
          style={styles.clearButton}>
          <Text style={[styles.clearGlyph, { color: getClearColor(styleArgs) }]}>✕</Text>
        </Pressable>
      )}
      {resolvedEndIcon}
    </View>
  );
};
