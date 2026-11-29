import React from 'react';
import { StyleProp, TextStyle } from 'react-native';
import { Text } from '../Typography';
import { PickerPalette } from './DateTimePicker.styles';

interface DatePickerLabelProps {
  palette: PickerPalette;
  style?: StyleProp<TextStyle>[];
  children?: React.ReactNode;
}

export const DatePickerLabel: React.FC<DatePickerLabelProps> = ({ palette, style = [], children }) => (
  <Text style={[{ color: palette.text, fontFamily: palette.fontFamily }, ...style]}>{children}</Text>
);
