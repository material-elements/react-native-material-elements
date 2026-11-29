import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Easing,
  LayoutChangeEvent,
  NativeSyntheticEvent,
  Pressable,
  TextInput,
  TextInputFocusEventData,
  TextInputSubmitEditingEventData,
  View,
} from 'react-native';
import { useReducedMotion } from '../../hooks';
import { IOS_PRESSED_OPACITY, useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { Box } from '../Box';
import { Text } from '../Typography';
import { getCancelTextStyles, getFieldStyles, getInputStyles, getSearchColors, styles } from './SearchBar.styles';
import { SearchBarProps } from './SearchBar.types';
import { ClearIcon, SearchIcon } from './SearchBarIcons';

const CANCEL_ANIMATION_DURATION = 200;
// the clear icon is 16-18px, 14px on each side reaches the 44x44 minimum touch target
const CLEAR_BUTTON_HIT_SLOP = 14;
const CANCEL_BUTTON_HIT_SLOP = { top: 4, bottom: 4 };

export const SearchBar = React.forwardRef<TextInput, SearchBarProps>(
  (
    {
      value,
      defaultValue = '',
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
      cancelText = 'Cancel',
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
    const [internalText, setInternalText] = useState(defaultValue);
    const [cancelActive, setCancelActive] = useState(false);
    const cancelWidth = useRef(new Animated.Value(0)).current;
    const progress = useRef(new Animated.Value(0)).current;
    const cancelAnimatedWidth = useRef(Animated.multiply(progress, cancelWidth)).current;

    useImperativeHandle(ref, () => inputRef.current as TextInput);

    const text = value ?? internalText;
    const hasText = text.length > 0;
    const cancelEnabled = showCancelButton ?? isIOS;
    const searchColors = getSearchColors({ colors, iosColors, isIOS });
    const styleArgs = { colors, iosColors, isIOS };

    useEffect(() => {
      Animated.timing(progress, {
        toValue: cancelActive ? 1 : 0,
        duration: reducedMotion ? 0 : CANCEL_ANIMATION_DURATION,
        easing: Easing.out(Easing.ease),
        // animates the width of the cancel button, a layout property
        useNativeDriver: false,
      }).start();
    }, [cancelActive, progress, reducedMotion]);

    const updateText = (next: string) => {
      if (value === undefined) {
        setInternalText(next);
      }
      onChangeText?.(next);
    };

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

    const cancelWidthStyle = { width: cancelAnimatedWidth, opacity: progress };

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
          {(loading || hasText) && (
            <View style={styles.trailing}>
              {loading && (
                <ActivityIndicator
                  testID={`${testID}-loading`}
                  size="small"
                  color={searchColors.icon}
                  accessibilityRole="progressbar"
                  accessibilityLabel="Loading"
                />
              )}
              {hasText && !disabled && (
                <Pressable
                  testID={`${testID}-clear-button`}
                  accessibilityRole="button"
                  accessibilityLabel="Clear text"
                  hitSlop={CLEAR_BUTTON_HIT_SLOP}
                  onPress={handleClear}
                  style={({ pressed }) => isIOS && pressed && { opacity: IOS_PRESSED_OPACITY }}>
                  <ClearIcon
                    color={searchColors.icon}
                    backgroundColor={searchColors.clearBackground}
                    crossColor={iosColors.background}
                  />
                </Pressable>
              )}
            </View>
          )}
        </View>
        {cancelEnabled && (
          <Animated.View
            testID={`${testID}-cancel-container`}
            pointerEvents={cancelActive ? 'auto' : 'none'}
            accessibilityElementsHidden={!cancelActive}
            importantForAccessibility={cancelActive ? 'auto' : 'no-hide-descendants'}
            style={[styles.cancelClip, cancelWidthStyle]}>
            <Pressable
              testID={`${testID}-cancel-button`}
              accessibilityRole="button"
              accessibilityLabel={cancelText}
              accessibilityState={{ disabled: !cancelActive }}
              hitSlop={CANCEL_BUTTON_HIT_SLOP}
              disabled={!cancelActive}
              onPress={handleCancel}
              onLayout={(event: LayoutChangeEvent) => cancelWidth.setValue(event.nativeEvent.layout.width)}
              style={({ pressed }) => [styles.cancelButton, isIOS && pressed && { opacity: IOS_PRESSED_OPACITY }]}>
              <Text design={design} numberOfLines={1} style={getCancelTextStyles({ isIOS, color: searchColors.tint })}>
                {cancelText}
              </Text>
            </Pressable>
          </Animated.View>
        )}
      </Box>
    );
  },
);

SearchBar.displayName = 'SearchBar';
