import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, ListRenderItemInfo, Pressable, Text, View } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { TextField } from '../TextField';
import {
  DEFAULT_LIST_MAX_HEIGHT,
  getClearColor,
  getListStyles,
  getOptionStyles,
  getOptionTextStyles,
  getStatusTextStyles,
  styles,
} from './Autocomplete.styles';
import { AutocompleteInputChangeReason, AutocompleteProps } from './Autocomplete.types';
import { defaultFilterOptions, defaultGetOptionLabel } from './Autocomplete.utils';

// The input blurs before the press of an option is delivered, so closing the list is slightly delayed.
const BLUR_CLOSE_DELAY = 150;
const DEFAULT_MAX_OPTIONS = 100;

const AutocompleteInner = <T,>(
  {
    options,
    value,
    defaultValue,
    inputValue,
    defaultInputValue,
    onInputChange,
    onSelect,
    onChange,
    onSubmit,
    getOptionLabel = defaultGetOptionLabel,
    getOptionKey,
    isOptionEqualToValue,
    filterOptions,
    renderOption,
    freeSolo = false,
    loading = false,
    loadingText = 'Loading…',
    noOptionsText = 'No options',
    openOnFocus = true,
    clearable = true,
    clearAccessibilityLabel = 'Clear',
    maxOptions = DEFAULT_MAX_OPTIONS,
    listMaxHeight = DEFAULT_LIST_MAX_HEIGHT,
    disabled = false,
    startIcon,
    endIcon,
    style,
    sx,
    listStyle,
    optionStyle,
    design,
    testID = 'autocomplete',
    onFocus,
    onBlur,
    onSubmitEditing,
    clearButtonMode,
    ...textFieldProps
  }: AutocompleteProps<T>,
  ref: React.ForwardedRef<View>,
) => {
  const colors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const isIOS = useDesign(design) === 'ios';
  const styleArgs = { colors, iosColors, isIOS };

  const isSelectionControlled = value !== undefined;
  const isInputControlled = inputValue !== undefined;
  const [internalSelected, setInternalSelected] = useState<T | null>(defaultValue ?? null);
  const selected = isSelectionControlled ? value : internalSelected;
  const selectedLabel = selected !== null && selected !== undefined ? getOptionLabel(selected) : '';
  const [internalInput, setInternalInput] = useState(defaultInputValue ?? selectedLabel);
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>();
  const previousLabel = useRef(selectedLabel);

  const text = isInputControlled ? inputValue : internalInput;

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = undefined;
    }
  };

  useEffect(() => clearCloseTimer, []);

  const updateText = useCallback(
    (next: string, reason: AutocompleteInputChangeReason) => {
      if (!isInputControlled) {
        setInternalInput(next);
      }
      onInputChange?.(next, reason);
    },
    [isInputControlled, onInputChange],
  );

  // A new selected option from the outside updates the text to its label.
  useEffect(() => {
    if (previousLabel.current === selectedLabel) {
      return;
    }
    previousLabel.current = selectedLabel;
    if (selected !== null && selected !== undefined && selectedLabel !== text) {
      updateText(selectedLabel, 'reset');
    }
  }, [selected, selectedLabel, text, updateText]);

  const isSelectedText = selected !== null && selected !== undefined && text === selectedLabel;
  const filterText = isSelectedText ? '' : text;
  const filtered = filterOptions
    ? filterOptions(options, { inputValue: filterText })
    : defaultFilterOptions(options, filterText, getOptionLabel);
  const visibleOptions = filtered.slice(0, maxOptions);
  const showNoOptions = !loading && !freeSolo && visibleOptions.length === 0;
  const showList = open && !disabled && (loading || showNoOptions || visibleOptions.length > 0);

  const isSelected = (option: T) => {
    if (selected === null || selected === undefined) {
      return false;
    }
    return isOptionEqualToValue
      ? isOptionEqualToValue(option, selected)
      : option === selected || getOptionLabel(option) === getOptionLabel(selected);
  };

  const handleChangeText = (next: string, reason: AutocompleteInputChangeReason = 'input') => {
    updateText(next, reason);
    if (next === '' && selected !== null && selected !== undefined) {
      if (!isSelectionControlled) {
        setInternalSelected(null);
      }
      onChange?.(null);
    }
    setOpen(true);
  };

  const handleSelect = (option: T, index: number) => {
    clearCloseTimer();
    if (!isSelectionControlled) {
      setInternalSelected(option);
    }
    updateText(getOptionLabel(option), 'select');
    setOpen(false);
    onSelect?.(option, index);
    onChange?.(option);
  };

  const handleClear = () => {
    handleChangeText('', 'clear');
  };

  const handleFocus: NonNullable<AutocompleteProps<T>['onFocus']> = event => {
    clearCloseTimer();
    if (openOnFocus) {
      setOpen(true);
    }
    onFocus?.(event);
  };

  const handleBlur: NonNullable<AutocompleteProps<T>['onBlur']> = event => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpen(false), BLUR_CLOSE_DELAY);
    onBlur?.(event);
  };

  const handleSubmit: NonNullable<AutocompleteProps<T>['onSubmitEditing']> = event => {
    setOpen(false);
    onSubmit?.(text);
    onSubmitEditing?.(event);
  };

  const resolvedEndIcon = typeof endIcon === 'function' ? endIcon(colors) : endIcon;
  const showClear = clearable && !isIOS && !disabled && text.length > 0;
  const endAdornment =
    showClear || resolvedEndIcon ? (
      <View style={styles.adornments}>
        {showClear && (
          <Pressable
            testID={`${testID}-clear`}
            accessibilityRole="button"
            accessibilityLabel={clearAccessibilityLabel}
            hitSlop={8}
            onPress={handleClear}
            style={styles.clearButton}>
            <Text style={[styles.clearGlyph, { color: getClearColor(styleArgs) }]}>✕</Text>
          </Pressable>
        )}
        {resolvedEndIcon}
      </View>
    ) : undefined;

  const renderItem = ({ item, index }: ListRenderItemInfo<T>) => {
    const optionSelected = isSelected(item);
    const label = getOptionLabel(item);

    return (
      <Pressable
        testID={`${testID}-option-${index}`}
        accessibilityRole="menuitem"
        accessibilityLabel={label}
        accessibilityState={{ selected: optionSelected }}
        onPress={() => handleSelect(item, index)}
        android_ripple={isIOS ? undefined : { color: 'rgba(0,0,0,0.12)' }}
        style={[
          styles.option,
          getOptionStyles({ ...styleArgs, selected: optionSelected, last: index === visibleOptions.length - 1 }),
          optionStyle,
        ]}>
        {renderOption ? (
          renderOption(item, { selected: optionSelected, index })
        ) : (
          <Text numberOfLines={1} style={getOptionTextStyles({ ...styleArgs, selected: optionSelected })}>
            {label}
          </Text>
        )}
      </Pressable>
    );
  };

  return (
    <View ref={ref} testID={testID} style={[style, sx && generateElementStyles(sx)]}>
      <TextField
        accessibilityRole="combobox"
        accessibilityState={{ disabled, busy: loading, expanded: showList }}
        autoCapitalize="none"
        autoCorrect={false}
        {...textFieldProps}
        testID={`${testID}-input`}
        design={design}
        editable={!disabled}
        loading={loading}
        value={text}
        clearButtonMode={clearable ? clearButtonMode : 'never'}
        startAdornment={startIcon}
        endAdornment={endAdornment}
        onChangeText={next => handleChangeText(next)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onSubmitEditing={handleSubmit}
        returnKeyType={textFieldProps.returnKeyType ?? (freeSolo ? 'done' : 'search')}
      />
      {showList && (
        <View testID={`${testID}-list`} style={[styles.list, getListStyles(styleArgs), listStyle]}>
          {loading ? (
            <View testID={`${testID}-loading`} accessibilityLiveRegion="polite" style={styles.status}>
              <Text style={getStatusTextStyles(styleArgs)}>{loadingText}</Text>
            </View>
          ) : showNoOptions ? (
            <View testID={`${testID}-no-options`} accessibilityLiveRegion="polite" style={styles.status}>
              <Text style={getStatusTextStyles(styleArgs)}>{noOptionsText}</Text>
            </View>
          ) : (
            <FlatList
              accessibilityRole="menu"
              data={visibleOptions}
              extraData={selected}
              renderItem={renderItem}
              keyExtractor={(option, index) =>
                getOptionKey ? getOptionKey(option, index) : `${getOptionLabel(option)}-${index}`
              }
              keyboardShouldPersistTaps="handled"
              nestedScrollEnabled
              style={{ maxHeight: listMaxHeight }}
            />
          )}
        </View>
      )}
    </View>
  );
};

const AutocompleteBase = React.forwardRef(AutocompleteInner);
AutocompleteBase.displayName = 'Autocomplete';

export const Autocomplete = AutocompleteBase as <T = string>(
  props: AutocompleteProps<T> & { ref?: React.Ref<View> },
) => React.ReactElement | null;
