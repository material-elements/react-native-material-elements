import { ViewStyle } from 'react-native';

export const createModalBackgroundStyles = (backgroundColor = 'rgba(0,0,0,0.5)'): ViewStyle => {
  const baseStyles: ViewStyle = {
    flex: 1,
    backgroundColor,
  };

  return baseStyles;
};
