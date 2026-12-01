import React, { useCallback } from 'react';
import { Pressable, StyleProp, Text, ViewStyle } from 'react-native';
import { getOptionStyles, getOptionTextStyles, StyleArgs, styles } from './Autocomplete.styles';
import { AutocompleteProps } from './Autocomplete.types';

interface AutocompleteOptionProps<T> {
  option: T;
  index: number;
  label: string;
  selected: boolean;
  last: boolean;
  testID: string;
  styleArgs: StyleArgs;
  optionStyle?: StyleProp<ViewStyle>;
  renderOption?: AutocompleteProps<T>['renderOption'];
  onSelect: (option: T, index: number) => void;
}

const AutocompleteOptionInner = <T,>({
  option,
  index,
  label,
  selected,
  last,
  testID,
  styleArgs,
  optionStyle,
  renderOption,
  onSelect,
}: AutocompleteOptionProps<T>) => {
  const onPress = useCallback(() => onSelect(option, index), [onSelect, option, index]);

  return (
    <Pressable
      testID={testID}
      accessibilityRole="menuitem"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={onPress}
      android_ripple={styleArgs.isIOS ? undefined : { color: 'rgba(0,0,0,0.12)' }}
      style={[styles.option, getOptionStyles({ ...styleArgs, selected, last }), optionStyle]}>
      {renderOption ? (
        renderOption(option, { selected, index })
      ) : (
        <Text numberOfLines={1} style={getOptionTextStyles({ ...styleArgs, selected })}>
          {label}
        </Text>
      )}
    </Pressable>
  );
};

export const AutocompleteOption = React.memo(AutocompleteOptionInner) as typeof AutocompleteOptionInner;
