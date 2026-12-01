import React from 'react';
import { ColorValue, StyleProp, StyleSheet, TextStyle, View, ViewStyle } from 'react-native';
import { ActivityIndicator } from '../ActivityIndicator';
import { Text } from '../Typography';
import { styles } from './Button.styles';
import { ButtonProps } from './Button.types';

interface ButtonLabelProps {
  label?: string;
  color: ColorValue;
  labelStyle: StyleProp<TextStyle>;
}

export const ButtonLabel: React.FC<ButtonLabelProps> = ({ label, color, labelStyle }) => (
  <View style={styles.buttonLabelContainer}>
    <Text style={StyleSheet.flatten([{ color }, labelStyle])}>{label}</Text>
  </View>
);

interface ButtonStartAdornmentProps {
  icon: React.ReactNode;
  loading?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  loader: React.ReactNode;
}

export const ButtonStartAdornment: React.FC<ButtonStartAdornmentProps> = ({ icon, loading, containerStyle, loader }) => {
  if (!icon && !loading) {
    return null;
  }

  return <View style={[styles.iconContainer, styles.leftIconContainer, containerStyle]}>{loading ? loader : icon}</View>;
};

interface ButtonEndAdornmentProps {
  icon: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
}

export const ButtonEndAdornment: React.FC<ButtonEndAdornmentProps> = ({ icon, containerStyle }) =>
  icon ? <View style={[styles.iconContainer, styles.rightIconContainer, containerStyle]}>{icon}</View> : null;

interface ButtonLoaderProps extends Pick<ButtonProps, 'loadingIndicatorVariant' | 'switchSpinnerMode' | 'loadingIndicatorSize'> {
  color?: ColorValue;
  testID: string;
}

export const ButtonLoader: React.FC<ButtonLoaderProps> = ({
  loadingIndicatorVariant,
  switchSpinnerMode,
  loadingIndicatorSize,
  color,
  testID,
}) => (
  <ActivityIndicator
    variant={loadingIndicatorVariant}
    color={color}
    switchMode={switchSpinnerMode}
    size={loadingIndicatorSize}
    testID={testID}
  />
);
