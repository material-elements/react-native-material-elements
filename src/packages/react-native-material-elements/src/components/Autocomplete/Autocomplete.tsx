import React from 'react';
import { View } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { TextField } from '../TextField';
import { AutocompleteProps } from './Autocomplete.types';
import { resolveAutocompleteProps } from './Autocomplete.utils';
import { AutocompleteList } from './AutocompleteList';
import { getAutocompleteEndAdornment } from './AutocompleteEndAdornment';
import { useAutocomplete } from './useAutocomplete';

const AutocompleteInner = <T,>(props: AutocompleteProps<T>, ref: React.ForwardedRef<View>) => {
  const {
    options,
    value,
    defaultValue,
    inputValue,
    defaultInputValue,
    onInputChange,
    onSelect,
    onChange,
    onSubmit,
    getOptionLabel,
    getOptionKey,
    isOptionEqualToValue,
    filterOptions,
    renderOption,
    freeSolo,
    loading,
    loadingText,
    noOptionsText,
    openOnFocus,
    clearable,
    clearAccessibilityLabel,
    maxOptions,
    listMaxHeight,
    disabled,
    startIcon,
    endIcon,
    style,
    sx,
    listStyle,
    optionStyle,
    design,
    testID,
    onFocus,
    onBlur,
    onSubmitEditing,
    clearButtonMode,
    ...textFieldProps
  } = resolveAutocompleteProps(props);

  const colors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const isIOS = useDesign(design) === 'ios';

  const autocomplete = useAutocomplete({
    options,
    value,
    defaultValue,
    inputValue,
    defaultInputValue,
    onInputChange,
    onSelect,
    onChange,
    onSubmit,
    getOptionLabel,
    filterOptions,
    freeSolo,
    loading,
    maxOptions,
    disabled,
    openOnFocus,
    onFocus,
    onBlur,
    onSubmitEditing,
  });

  const endAdornment = getAutocompleteEndAdornment({
    styleArgs: { colors, iosColors, isIOS },
    text: autocomplete.text,
    clearable,
    disabled,
    endIcon,
    testID,
    clearAccessibilityLabel,
    onClear: autocomplete.handleClear,
  });

  return (
    <View ref={ref} testID={testID} style={[style, sx && generateElementStyles(sx)]}>
      <TextField
        accessibilityRole="combobox"
        accessibilityState={{ disabled, busy: loading, expanded: autocomplete.showList }}
        autoCapitalize="none"
        autoCorrect={false}
        {...textFieldProps}
        testID={`${testID}-input`}
        design={design}
        editable={!disabled}
        loading={loading}
        value={autocomplete.text}
        clearButtonMode={clearable ? clearButtonMode : 'never'}
        startAdornment={startIcon}
        endAdornment={endAdornment}
        onChangeText={next => autocomplete.handleChangeText(next)}
        onFocus={autocomplete.handleFocus}
        onBlur={autocomplete.handleBlur}
        onSubmitEditing={autocomplete.handleSubmit}
        returnKeyType={textFieldProps.returnKeyType ?? (freeSolo ? 'done' : 'search')}
      />
      {autocomplete.showList && (
        <AutocompleteList
          testID={testID}
          isIOS={isIOS}
          loading={loading}
          showNoOptions={autocomplete.showNoOptions}
          loadingText={loadingText}
          noOptionsText={noOptionsText}
          visibleOptions={autocomplete.visibleOptions}
          selected={autocomplete.selected}
          listMaxHeight={listMaxHeight}
          getOptionLabel={getOptionLabel}
          getOptionKey={getOptionKey}
          isOptionEqualToValue={isOptionEqualToValue}
          renderOption={renderOption}
          onSelect={autocomplete.handleSelect}
          listStyle={listStyle}
          optionStyle={optionStyle}
        />
      )}
    </View>
  );
};

const AutocompleteBase = React.forwardRef(AutocompleteInner);
AutocompleteBase.displayName = 'Autocomplete';

export const Autocomplete = AutocompleteBase as <T = string>(
  props: AutocompleteProps<T> & { ref?: React.Ref<View> },
) => React.ReactElement | null;
