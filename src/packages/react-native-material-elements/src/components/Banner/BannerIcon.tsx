import React from 'react';
import { View } from 'react-native';
import { useThemedProps } from '../../hooks';
import { Text } from '../Typography';
import { BANNER_GLYPHS, styles } from './Banner.styles';
import { BannerProps, BannerType } from './Banner.types';

interface BannerIconProps {
  icon: BannerProps['icon'];
  type: BannerType;
  accent: string;
  testID: string;
}

export const BannerIcon: React.FC<BannerIconProps> = ({ icon, type, accent, testID }) => {
  const { icon: themedIcon } = useThemedProps({ icon: icon || undefined });

  if (icon === false) {
    return null;
  }
  if (themedIcon) {
    return <View style={styles.customIcon}>{themedIcon}</View>;
  }
  return (
    <View style={[styles.iconContainer, { backgroundColor: accent }]} testID={`${testID}-icon`}>
      <Text style={styles.iconGlyph}>{BANNER_GLYPHS[type]}</Text>
    </View>
  );
};
