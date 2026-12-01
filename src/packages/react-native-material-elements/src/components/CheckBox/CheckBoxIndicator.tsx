import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { IOSColors } from '../../libraries';
import { Theme } from '../../libraries/types';
import { getVariant } from '../../utils';
import {
  CHECKBOX_IOS_MEDIUM_SIZE,
  CHECKBOX_IOS_SMALL_SIZE,
  CHECKBOX_MEDIUM_SIZE,
  CHECKBOX_SMALL_SIZE,
} from './CheckBox.constants';
import { CheckBoxProps, CheckBoxVariationThemeConfig } from './CheckBox.types';

const CHECKBOX_IMAGES = {
  checked: { small: require('./images/check-box-small.png'), medium: require('./images/check-box-medium.png') },
  unchecked: {
    small: require('./images/check-box-outline-small.png'),
    medium: require('./images/check-box-outline-medium.png'),
  },
};

export interface CheckBoxIndicatorProps extends Pick<CheckBoxProps, 'variant' | 'size' | 'isChecked'> {
  isIOS: boolean;
  themeColors: Theme;
  iosColors: IOSColors;
  color?: string;
  themeVariantColors: CheckBoxVariationThemeConfig['colors'];
  testID?: string;
}

const renderIOSIndicator = ({
  variant,
  size,
  isChecked,
  color,
  themeVariantColors,
  testID,
  themeColors,
  iosColors,
}: CheckBoxIndicatorProps) => {
  const iosSize = size === 'small' ? CHECKBOX_IOS_SMALL_SIZE : CHECKBOX_IOS_MEDIUM_SIZE;
  const iosColor = color ?? (variant ? getVariant({ variant, colors: themeColors, config: themeVariantColors }) : iosColors.blue);
  const scale = iosSize / CHECKBOX_IOS_MEDIUM_SIZE;

  return (
    <View
      style={StyleSheet.flatten([
        styles.iosCheckBox,
        { width: iosSize, height: iosSize, borderRadius: iosSize / 2 },
        isChecked ? { backgroundColor: iosColor } : { borderWidth: 1.5, borderColor: iosColors.gray3 },
      ])}
      testID={testID}>
      {isChecked && (
        <View
          style={[
            styles.iosCheckMark,
            { width: 7 * scale, height: 12 * scale, borderColor: iosColors.white, marginTop: -2 * scale },
          ]}
        />
      )}
    </View>
  );
};

const renderMaterialIndicator = ({
  variant,
  size,
  isChecked,
  color,
  themeVariantColors,
  testID,
  themeColors,
}: CheckBoxIndicatorProps) => {
  const sizeKey = size === 'small' ? 'small' : 'medium';
  const dimension = size === 'small' ? CHECKBOX_SMALL_SIZE : CHECKBOX_MEDIUM_SIZE;
  const source = CHECKBOX_IMAGES[isChecked ? 'checked' : 'unchecked'][sizeKey];
  const checkedColor = color ?? getVariant({ variant, colors: themeColors, config: themeVariantColors });
  const tintColor = isChecked ? checkedColor : themeColors.gray[600];

  return (
    <Image source={source} style={StyleSheet.flatten([{ tintColor }, { width: dimension, height: dimension }])} testID={testID} />
  );
};

// Rendered as a host element so the surrounding touchable can inject its props into it
export const createCheckBoxIndicator = (props: CheckBoxIndicatorProps) =>
  props.isIOS ? renderIOSIndicator(props) : renderMaterialIndicator(props);

const styles = StyleSheet.create({
  iosCheckBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iosCheckMark: {
    borderRightWidth: 2,
    borderBottomWidth: 2,
    transform: [{ rotate: '45deg' }],
  },
});
