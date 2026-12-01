import React, { useCallback, useMemo } from 'react';
import { FlatList, ListRenderItemInfo, StyleProp, Text, View, ViewStyle } from 'react-native';
import { useIOSColors, useThemeColorsSelector } from '../../libraries';
import { getListStyles, getStatusTextStyles, StyleArgs, styles } from './Autocomplete.styles';
import { AutocompleteProps } from './Autocomplete.types';
import { isOptionSelected } from './Autocomplete.utils';
import { AutocompleteOption } from './AutocompleteOption';

interface AutocompleteListProps<T> {
  testID: string;
  isIOS: boolean;
  loading: boolean;
  showNoOptions: boolean;
  loadingText: string;
  noOptionsText: string;
  visibleOptions: T[];
  selected: T | null;
  listMaxHeight: number;
  getOptionLabel: (option: T) => string;
  getOptionKey?: AutocompleteProps<T>['getOptionKey'];
  isOptionEqualToValue?: AutocompleteProps<T>['isOptionEqualToValue'];
  renderOption?: AutocompleteProps<T>['renderOption'];
  onSelect: (option: T, index: number) => void;
  listStyle?: StyleProp<ViewStyle>;
  optionStyle?: StyleProp<ViewStyle>;
}

const StatusMessage = ({ testID, text, styleArgs }: { testID: string; text: string; styleArgs: StyleArgs }) => (
  <View testID={testID} accessibilityLiveRegion="polite" style={styles.status}>
    <Text style={getStatusTextStyles(styleArgs)}>{text}</Text>
  </View>
);

export const AutocompleteList = <T,>({
  testID,
  isIOS,
  loading,
  showNoOptions,
  loadingText,
  noOptionsText,
  visibleOptions,
  selected,
  listMaxHeight,
  getOptionLabel,
  getOptionKey,
  isOptionEqualToValue,
  renderOption,
  onSelect,
  listStyle,
  optionStyle,
}: AutocompleteListProps<T>) => {
  const colors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const styleArgs = useMemo(() => ({ colors, iosColors, isIOS }), [colors, iosColors, isIOS]);

  const renderItem = useCallback(
    ({ item, index }: ListRenderItemInfo<T>) => (
      <AutocompleteOption
        option={item}
        index={index}
        label={getOptionLabel(item)}
        selected={isOptionSelected(item, selected, getOptionLabel, isOptionEqualToValue)}
        last={index === visibleOptions.length - 1}
        testID={`${testID}-option-${index}`}
        styleArgs={styleArgs}
        optionStyle={optionStyle}
        renderOption={renderOption}
        onSelect={onSelect}
      />
    ),
    [
      getOptionLabel,
      selected,
      isOptionEqualToValue,
      visibleOptions.length,
      testID,
      styleArgs,
      optionStyle,
      renderOption,
      onSelect,
    ],
  );

  const keyExtractor = useCallback(
    (option: T, index: number) => (getOptionKey ? getOptionKey(option, index) : `${getOptionLabel(option)}-${index}`),
    [getOptionKey, getOptionLabel],
  );

  const flatListStyle = useMemo(() => ({ maxHeight: listMaxHeight }), [listMaxHeight]);

  const renderContent = () => {
    if (loading) {
      return <StatusMessage testID={`${testID}-loading`} text={loadingText} styleArgs={styleArgs} />;
    }
    if (showNoOptions) {
      return <StatusMessage testID={`${testID}-no-options`} text={noOptionsText} styleArgs={styleArgs} />;
    }
    return (
      <FlatList
        accessibilityRole="menu"
        data={visibleOptions}
        extraData={selected}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled
        style={flatListStyle}
      />
    );
  };

  return (
    <View testID={`${testID}-list`} style={[styles.list, getListStyles(styleArgs), listStyle]}>
      {renderContent()}
    </View>
  );
};
