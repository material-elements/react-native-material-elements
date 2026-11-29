import React from 'react';
import { I18nManager, View } from 'react-native';
import { styles } from './SearchBar.styles';

type IconProps = {
  color: string;
  testID?: string;
};

export const SearchIcon = ({ color, testID }: IconProps) => (
  <View
    testID={testID}
    style={[styles.searchIcon, I18nManager.isRTL && styles.searchIconRTL]}
    importantForAccessibility="no"
    accessibilityElementsHidden>
    <View style={[styles.searchIconCircle, { borderColor: color }]} />
    <View style={[styles.searchIconHandle, { backgroundColor: color }]} />
  </View>
);

type ClearIconProps = IconProps & {
  /** Background of the round filled variant, a plain cross is drawn when it is omitted. */
  backgroundColor?: string;
  crossColor?: string;
};

export const ClearIcon = ({ color, backgroundColor, crossColor, testID }: ClearIconProps) => {
  const size = backgroundColor ? 16 : 18;
  const barLength = backgroundColor ? 8 : 12;
  const barColor = backgroundColor ? crossColor : color;
  const bar = { width: barLength, height: 1.5, borderRadius: 1, backgroundColor: barColor };

  return (
    <View
      testID={testID}
      style={[styles.cross, { width: size, height: size, borderRadius: size / 2, backgroundColor }]}
      importantForAccessibility="no"
      accessibilityElementsHidden>
      <View style={[styles.crossBar, bar, { transform: [{ rotate: '45deg' }] }]} />
      <View style={[styles.crossBar, bar, { transform: [{ rotate: '-45deg' }] }]} />
    </View>
  );
};
