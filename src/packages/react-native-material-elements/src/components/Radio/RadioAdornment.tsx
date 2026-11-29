import React from 'react';
import { GestureResponderEvent, StyleSheet, TouchableWithoutFeedback, View } from 'react-native';
import { RadioProps } from './Radio.types';
import { RadioLabel } from './RadioLabel';
import { styles } from './Radio.styles';
import { Design } from '../../libraries';

export interface RadioAdornmentProps
  extends Pick<
    RadioProps,
    | 'label'
    | 'description'
    | 'labelProps'
    | 'descriptionProps'
    | 'adornment'
    | 'adornmentContainerStyles'
    | 'labelContainerStyles'
  > {
  design: Design;
  themeLabelContainerStyles?: RadioProps['labelContainerStyles'];
  onPress: (event: GestureResponderEvent) => void;
}

export const RadioAdornment: React.FC<RadioAdornmentProps> = ({
  label,
  description,
  adornment,
  adornmentContainerStyles,
  labelContainerStyles,
  themeLabelContainerStyles,
  labelProps,
  descriptionProps,
  design,
  onPress,
}) => {
  if (!label && !description && !adornment) {
    return null;
  }

  const element = adornment ? (
    <View style={[adornmentContainerStyles]}>{adornment}</View>
  ) : (
    <RadioLabel
      label={label}
      description={description}
      labelProps={labelProps}
      descriptionProps={descriptionProps}
      design={design}
      labelVariation="h4"
      containerStyle={StyleSheet.flatten([themeLabelContainerStyles, labelContainerStyles])}
    />
  );

  return (
    <View style={[styles.contentContainer]}>
      <TouchableWithoutFeedback onPress={onPress}>{element}</TouchableWithoutFeedback>
    </View>
  );
};

RadioAdornment.displayName = 'RadioAdornment';
