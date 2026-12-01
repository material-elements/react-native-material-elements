import React from 'react';
import { Platform, Pressable } from 'react-native';
import { Text } from '../Typography';
import { BannerPalette, styles } from './Banner.styles';
import { BannerProps } from './Banner.types';
import { getPressedStyle } from './Banner.utils';

const BANNER_CLOSE_HIT_SLOP = { top: 12, bottom: 12, left: 12, right: 12 };

interface BannerCloseButtonProps extends Pick<BannerProps, 'dismissible' | 'onClose'> {
  isIOS: boolean;
  palette: BannerPalette;
  testID: string;
  onPress: () => void;
}

export const BannerCloseButton: React.FC<BannerCloseButtonProps> = ({
  dismissible,
  onClose,
  isIOS,
  palette,
  testID,
  onPress,
}) => {
  if (!(dismissible ?? !!onClose)) {
    return null;
  }

  return (
    <Pressable
      testID={`${testID}-close`}
      accessibilityRole="button"
      accessibilityLabel="Dismiss"
      hitSlop={BANNER_CLOSE_HIT_SLOP}
      onPress={onPress}
      android_ripple={Platform.OS === 'android' && !isIOS ? { borderless: true } : undefined}
      style={state => [styles.close, palette.close, getPressedStyle(isIOS, state.pressed)]}>
      <Text style={palette.closeGlyph}>✕</Text>
    </Pressable>
  );
};
