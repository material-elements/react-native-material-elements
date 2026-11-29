import React from 'react';
import { ColorValue, StyleProp, View, ViewStyle } from 'react-native';
import { Design } from '../../libraries';
import { Text } from '../Typography';
import { RadioProps } from './Radio.types';

export interface RadioLabelProps extends Pick<RadioProps, 'label' | 'description' | 'labelProps' | 'descriptionProps'> {
  design: Design;
  labelVariation: 'h4' | 'body1';
  descriptionColor?: ColorValue;
  containerStyle?: StyleProp<ViewStyle>;
}

export const RadioLabel: React.FC<RadioLabelProps> = ({
  label,
  description,
  labelProps,
  descriptionProps,
  design,
  labelVariation,
  descriptionColor,
  containerStyle,
}) => {
  const { sx: labelSx, ...restLabelProps } = labelProps || {};
  const { sx: descriptionSx, ...restDescriptionProps } = descriptionProps || {};

  return (
    <View style={containerStyle}>
      {label && (
        <Text variation={labelVariation} design={design} sx={labelSx} {...restLabelProps}>
          {label}
        </Text>
      )}
      {description && (
        <Text variation="h5" design={design} color={descriptionColor} sx={descriptionSx} {...restDescriptionProps}>
          {description}
        </Text>
      )}
    </View>
  );
};

RadioLabel.displayName = 'RadioLabel';
