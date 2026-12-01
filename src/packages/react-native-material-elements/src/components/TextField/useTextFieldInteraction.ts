import { useCallback, useRef, useState } from 'react';
import { LayoutChangeEvent, LayoutRectangle, NativeSyntheticEvent, TextInput, TextInputFocusEventData } from 'react-native';
import { TextFieldProps } from './Input.types';

type FocusEvent = NativeSyntheticEvent<TextInputFocusEventData>;

type InteractionArgs = Pick<TextFieldProps, 'value' | 'defaultValue' | 'onChangeText' | 'onFocus' | 'onBlur' | 'onLayout'>;

export const useTextFieldInteraction = ({ value, defaultValue, onChangeText, onFocus, onBlur, onLayout }: InteractionArgs) => {
  const inputRef = useRef<TextInput>(null);
  const [uncontrolledText, setUncontrolledText] = useState<string>(defaultValue ?? '');
  const [layout, setLayout] = useState<LayoutRectangle>();
  const [isFocused, setIsFocused] = useState<boolean>(false);

  const handleChangeText = (text: string) => {
    setUncontrolledText(text);
    onChangeText?.(text);
  };

  const handleClear = () => {
    inputRef.current?.clear();
    handleChangeText('');
  };

  const handleLayout = useCallback(
    (event: LayoutChangeEvent) => {
      onLayout?.(event);
      setLayout(event.nativeEvent.layout);
    },
    [onLayout],
  );

  const handleFocus = (event: FocusEvent) => {
    onFocus?.(event);
    setIsFocused(true);
  };

  const handleBlur = (event: FocusEvent) => {
    onBlur?.(event);
    setIsFocused(false);
  };

  return {
    inputRef,
    layout,
    isFocused,
    currentText: value ?? uncontrolledText,
    handleChangeText,
    handleClear,
    handleLayout,
    handleFocus,
    handleBlur,
  };
};
