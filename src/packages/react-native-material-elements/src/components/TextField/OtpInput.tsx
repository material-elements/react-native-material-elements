import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ColorValue,
  NativeSyntheticEvent,
  StyleSheet,
  TextInput,
  TextInputKeyPressEventData,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { Design, IOSColors, useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { Theme } from '../../libraries/types';
import { VariantTypes } from '../../utils';
import { getIOSOtpInputStyles, getOtpInputStyles } from './OtpInput.style';

export type OtpInputVariation = 'outlined' | 'underlined';
export type OTPInputProps = Omit<TextInputProps, 'onChange' | 'value' | 'onChangeText' | 'defaultValue'> & {
  /**
   * Total number of OTP input boxes.
   * Determines the length of the OTP code.
   */
  length: number;
  /**
   * Callback that receives the complete OTP string as user inputs values.
   */
  onChange?: (otp: string) => void;
  /**
   * Visual style variant (e.g., 'filled', 'outlined') to customize the appearance.
   */
  variant?: VariantTypes;
  /**
   * Styles applied to each individual OTP input box.
   */
  inputStyles?: TextStyle;
  /**
   * Styles applied to the container wrapping all OTP input boxes.
   */
  otpContainerStyles?: ViewStyle;
  /**
   * If true, renders each OTP input as a square.
   * Useful for consistent design across platforms.
   */
  square?: boolean;
  /**
   * If true, applies error styles to the inputs (e.g., red border).
   * Typically used for validation feedback.
   */
  error?: boolean;
  /**
   * Specifies the variation of the OTP input component.
   * Can be used to switch between different UI behavior or styles.
   */
  variation?: OtpInputVariation;
  /**
   * The active tint color for focused or filled input boxes.
   */
  tintColor?: ColorValue;
  /**
   * The inactive tint color for empty or unfocused input boxes.
   */
  offTintColor?: ColorValue;
  /**
   * Prefilled value for the OTP input.
   * Can be a string (e.g., "123") or number (e.g., 123) and will be split across input boxes.
   */
  defaultValue?: number | string;
  /**
   * Visual language of the input. `ios` renders rounded gray-filled boxes (or underlines) with iOS colors on every platform.
   * Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
};

type OtpDigitProps = Pick<OTPInputProps, 'variant' | 'square' | 'error' | 'tintColor' | 'offTintColor' | 'inputStyles'> & {
  index: number;
  digit: string;
  length: number;
  isFocused: boolean;
  isIOS: boolean;
  isUnderLineInput: boolean;
  iosColors: IOSColors;
  themeColors: Theme;
  testID: string;
  inputProps: TextInputProps;
  onChangeText: (text: string, index: number) => void;
  onKeyPress: (event: NativeSyntheticEvent<TextInputKeyPressEventData>, index: number) => void;
  onFocus: (index: number) => void;
  onBlur: () => void;
  registerInput: (node: TextInput | null, index: number) => void;
};

const OtpDigitComponent = ({
  index,
  digit,
  length,
  isFocused,
  isIOS,
  isUnderLineInput,
  iosColors,
  themeColors,
  variant,
  square,
  error,
  tintColor,
  offTintColor,
  inputStyles,
  testID,
  inputProps,
  onChangeText,
  onKeyPress,
  onFocus,
  onBlur,
  registerInput,
}: OtpDigitProps) => (
  <TextInput
    style={StyleSheet.flatten([
      styles.input,
      isIOS
        ? getIOSOtpInputStyles({
            length,
            colors: iosColors,
            isFocused,
            square,
            error,
            tintColor,
            offTintColor,
            underlined: isUnderLineInput,
          })
        : getOtpInputStyles({ length, colors: themeColors, variant, isFocused, square, error, tintColor, offTintColor }),
      inputStyles,
      isUnderLineInput && styles.underLineInput,
    ])}
    keyboardType="number-pad"
    maxLength={1}
    ref={node => registerInput(node, index)}
    onChangeText={text => onChangeText(text, index)}
    onKeyPress={event => onKeyPress(event, index)}
    value={digit}
    onFocus={() => onFocus(index)}
    onBlur={onBlur}
    selectTextOnFocus
    {...(isIOS && { selectionColor: iosColors.blue })}
    testID={`${testID}-${index}`}
    accessibilityLabel={`Digit ${index + 1} of ${length}`}
    accessibilityHint={error ? 'Invalid code' : undefined}
    {...inputProps}
  />
);

const shallowEqual = (a: object, b: object) => {
  const aKeys = Object.keys(a);
  return (
    aKeys.length === Object.keys(b).length &&
    aKeys.every(key => (a as Record<string, unknown>)[key] === (b as Record<string, unknown>)[key])
  );
};

// `inputProps` is a fresh rest object on every render, so it is compared by its entries
const areDigitPropsEqual = (prev: OtpDigitProps, next: OtpDigitProps) =>
  shallowEqual({ ...prev, inputProps: undefined }, { ...next, inputProps: undefined }) &&
  shallowEqual(prev.inputProps, next.inputProps);

const OtpDigit = React.memo(OtpDigitComponent, areDigitPropsEqual);

OtpDigit.displayName = 'OtpDigit';

export const OTPInput: React.FC<OTPInputProps> = ({
  length,
  onChange,
  inputStyles,
  otpContainerStyles,
  tintColor,
  offTintColor,
  defaultValue,
  square = false,
  error = false,
  variant = 'secondary',
  variation = 'outlined',
  testID = 'otp-input',
  design,
  ...props
}) => {
  const [otp, setOtp] = useState<string[]>(new Array(length).fill(''));
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const inputs = useRef<TextInput[]>([]);

  const isUnderLineInput = variation === 'underlined';

  const themeColors = useThemeColorsSelector();
  const isIOS = useDesign(design) === 'ios';
  const iosColors = useIOSColors();

  const otpRef = useRef(otp);
  const lengthRef = useRef(length);
  otpRef.current = otp;
  lengthRef.current = length;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const updateOtp = useCallback((newOtp: string[]) => {
    setOtp(newOtp);
    onChangeRef.current?.(newOtp.join(''));
  }, []);

  const handleChangeText = useCallback(
    (text: string, index: number) => {
      if (text.length > 1) {
        return;
      }

      const newOtp = [...otpRef.current];
      newOtp[index] = text;
      updateOtp(newOtp);

      if (text && index < lengthRef.current - 1) {
        inputs.current[index + 1]?.focus();
      }
    },
    [updateOtp],
  );

  const handleKeyPress = useCallback(
    (e: NativeSyntheticEvent<TextInputKeyPressEventData>, index: number) => {
      if (e.nativeEvent.key === 'Backspace') {
        const newOtp = [...otpRef.current];
        newOtp[index] = '';
        updateOtp(newOtp);

        if (index > 0) {
          inputs.current[index - 1]?.focus();
        }
      }
    },
    [updateOtp],
  );

  const handleFocus = useCallback((index: number) => setFocusedIndex(index), []);
  const handleBlur = useCallback(() => setFocusedIndex(null), []);
  const registerInput = useCallback((node: TextInput | null, index: number) => {
    if (node) {
      inputs.current[index] = node;
    }
  }, []);

  useEffect(() => {
    setOtp(new Array(length).fill(''));
  }, [length]);

  useEffect(() => {
    if (defaultValue) {
      const defaultValueText = defaultValue.toString();
      const otpLength = lengthRef.current;

      if (defaultValueText.length > otpLength) {
        throw new Error('Default value must be equal or less then otp length');
      }

      setOtp(defaultValueText.split('').concat(Array(otpLength - defaultValueText.length).fill('')));
    }
  }, [defaultValue]);

  return (
    <View style={StyleSheet.flatten([styles.container, otpContainerStyles])}>
      {otp.map((digit, index) => (
        <OtpDigit
          key={index}
          index={index}
          digit={digit}
          length={length}
          isFocused={focusedIndex === index}
          isIOS={isIOS}
          isUnderLineInput={isUnderLineInput}
          iosColors={iosColors}
          themeColors={themeColors}
          variant={variant}
          square={square}
          error={error}
          tintColor={tintColor}
          offTintColor={offTintColor}
          inputStyles={inputStyles}
          testID={testID}
          inputProps={props}
          onChangeText={handleChangeText}
          onKeyPress={handleKeyPress}
          onFocus={handleFocus}
          onBlur={handleBlur}
          registerInput={registerInput}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  input: {
    height: 50,
    borderWidth: 0.8,
    color: 'red',
    textAlign: 'center',
    marginHorizontal: 5,
    fontSize: 18,
  },
  underLineInput: {
    borderRadius: 0,
    borderTopWidth: 0,
    borderEndWidth: 0,
    borderStartWidth: 0,
  },
});
