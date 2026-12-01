import React, { useImperativeHandle, useRef, useState } from 'react';
import { NativeSyntheticEvent, TextInput, TextInputFocusEventData, TextInputSubmitEditingEventData, View } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { Box } from '../Box';
import { getFieldStyles, getInputStyles, getSearchColors, styles } from './SearchBar.styles';
import { SearchBarProps } from './SearchBar.types';
import { SearchBarCancel } from './SearchBarCancel';
import { SearchIcon } from './SearchBarIcons';
import { SearchBarTrailing } from './SearchBarTrailing';
import { useCancelAnimation } from './useCancelAnimation';
import { useSearchBarText } from './useSearchBarText';

export const SearchBar = React.forwardRef<TextInput, SearchBarProps>(
  (
    {
      value,
      defaultValue,
      onChangeText,
      onSubmit,
      onCancel,
      onClear,
      onFocus,
      onBlur,
      placeholder = 'Search',
      autoFocus,
      loading = false,
      showCancelButton,
      cancelText,
      disabled = false,
      style,
      sx,
      fieldStyle,
      inputStyle,
      design,
      testID = 'search-bar',
      ...props
    },
    ref,
  ) => {
    const colors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const isIOS = useDesign(design) === 'ios';
    const reducedMotion = useReducedMotion();
    const inputRef = useRef<TextInput>(null);
    const [cancelActive, setCancelActive] = useState(false);
    const { cancelWidth, cancelWidthStyle } = useCancelAnimation(cancelActive, reducedMotion);
    const { text, updateText } = useSearchBarText({ value, defaultValue, onChangeText });

    useImperativeHandle(ref, () => inputRef.current as TextInput);

    const hasText = text.length > 0;
    const cancelEnabled = showCancelButton ?? isIOS;
    const searchColors = getSearchColors({ colors, iosColors, isIOS });
    const styleArgs = { colors, iosColors, isIOS };

    const handleFocus = (event: NativeSyntheticEvent<TextInputFocusEventData>) => {
      setCancelActive(true);
      onFocus?.(event);
    };

    const handleBlur = (event: NativeSyntheticEvent<TextInputFocusEventData>) => {
      if (!hasText) {
        setCancelActive(false);
      }
      onBlur?.(event);
    };

    const handleSubmit = (event: NativeSyntheticEvent<TextInputSubmitEditingEventData>) => {
      onSubmit?.(event.nativeEvent.text ?? text);
    };

    const handleClear = () => {
      updateText('');
      inputRef.current?.focus();
      onClear?.();
    };

    const handleCancel = () => {
      if (hasText) {
        updateText('');
      }
      inputRef.current?.blur();
      setCancelActive(false);
      onCancel?.();
    };

    return (
      <Box testID={testID} accessibilityRole="search" sx={sx} style={[styles.container, style]}>
        <View
          testID={`${testID}-field`}
          style={[
            styles.field,
            isIOS ? styles.iosField : styles.materialField,
            getFieldStyles({ ...styleArgs, disabled }),
            fieldStyle,
          ]}>
          <SearchIcon testID={`${testID}-icon`} color={searchColors.icon} />
          <TextInput
            ref={inputRef}
            testID={`${testID}-input`}
            value={text}
            placeholder={placeholder}
            placeholderTextColor={searchColors.placeholder}
            selectionColor={searchColors.tint}
            cursorColor={searchColors.tint}
            accessibilityLabel={placeholder}
            accessibilityState={{ disabled, busy: loading }}
            returnKeyType="search"
            autoCapitalize="none"
            autoCorrect={false}
            autoFocus={autoFocus}
            editable={!disabled}
            onChangeText={updateText}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onSubmitEditing={handleSubmit}
            style={[styles.input, getInputStyles(styleArgs), inputStyle]}
            {...props}
          />
          <SearchBarTrailing
            testID={testID}
            loading={loading}
            hasText={hasText}
            disabled={disabled}
            isIOS={isIOS}
            iconColor={searchColors.icon}
            clearBackground={searchColors.clearBackground}
            crossColor={iosColors.background}
            onClear={handleClear}
          />
        </View>
        {cancelEnabled && (
          <SearchBarCancel
            testID={testID}
            active={cancelActive}
            isIOS={isIOS}
            design={design}
            color={searchColors.tint}
            cancelText={cancelText ?? 'Cancel'}
            animatedStyle={cancelWidthStyle}
            cancelWidth={cancelWidth}
            onPress={handleCancel}
          />
        )}
      </Box>
    );
  },
);

SearchBar.displayName = 'SearchBar';
