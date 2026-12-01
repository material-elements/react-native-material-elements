import React from 'react';
import { Pressable, View } from 'react-native';
import { IOS_DISABLED_OPACITY } from '../../libraries';
import { Text } from '../Typography';
import { BannerPalette, styles } from './Banner.styles';
import { BannerAction } from './Banner.types';
import { getPressedStyle } from './Banner.utils';

const BANNER_ACTION_HIT_SLOP = { top: 6, bottom: 6 };

interface BannerActionButtonProps extends BannerAction {
  testID: string;
  isIOS: boolean;
  palette: BannerPalette;
}

const getDisabledStyle = (isIOS: boolean) => ({ opacity: isIOS ? IOS_DISABLED_OPACITY : 0.5 });

const BannerActionButton = React.memo<BannerActionButtonProps>(({ label, onPress, disabled, testID, isIOS, palette }) => (
  <Pressable
    testID={testID}
    accessibilityRole="button"
    accessibilityState={{ disabled: !!disabled }}
    hitSlop={BANNER_ACTION_HIT_SLOP}
    disabled={disabled}
    onPress={onPress}
    android_ripple={isIOS ? undefined : { color: `${palette.accent}33` }}
    style={state => [
      styles.action,
      palette.actionButton,
      getPressedStyle(isIOS, state.pressed),
      disabled && getDisabledStyle(isIOS),
    ]}>
    <Text style={palette.action}>{label}</Text>
  </Pressable>
));

BannerActionButton.displayName = 'BannerActionButton';

interface BannerActionsProps {
  actions?: BannerAction[];
  testID: string;
  isIOS: boolean;
  palette: BannerPalette;
}

export const BannerActions: React.FC<BannerActionsProps> = ({ actions, testID, isIOS, palette }) => {
  if (!actions?.length) {
    return null;
  }

  return (
    <View style={[styles.actions, palette.actions]}>
      {actions.map(({ label, onPress, disabled, testID: actionTestID }, index) => (
        <BannerActionButton
          key={`${label}-${index}`}
          label={label}
          onPress={onPress}
          disabled={disabled}
          testID={actionTestID ?? `${testID}-action-${index}`}
          isIOS={isIOS}
          palette={palette}
        />
      ))}
    </View>
  );
};
