import React, { useMemo } from 'react';
import { Animated, View } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { BannerProps } from './Banner.types';
import { getBannerPalette, styles } from './Banner.styles';
import { BannerActions } from './BannerActions';
import { BannerCloseButton } from './BannerCloseButton';
import { BannerContent } from './BannerContent';
import { BannerIcon } from './BannerIcon';
import { useBanner } from './useBanner';

const ENTER_OFFSET = -8;

export const Banner = React.forwardRef<View, BannerProps>(
  (
    {
      title,
      message,
      children,
      type = 'info',
      icon,
      actions,
      dismissible,
      onClose,
      visible,
      animationDuration,
      design,
      style,
      sx,
      titleStyle,
      messageStyle,
      testID = 'banner-test-id',
      ...props
    },
    ref,
  ) => {
    const themeColors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const isIOS = useDesign(design) === 'ios';
    const { mounted, progress, close } = useBanner({ visible, animationDuration, title, message, onClose });

    const palette = useMemo(
      () => getBannerPalette({ type, isIOS, colors: themeColors, iosColors }),
      [type, isIOS, themeColors, iosColors],
    );

    if (!mounted) {
      return null;
    }

    return (
      <Animated.View
        ref={ref}
        testID={testID}
        accessibilityRole="alert"
        accessibilityLiveRegion="polite"
        {...props}
        style={[
          palette.container,
          sx && generateElementStyles(sx),
          style,
          {
            opacity: progress,
            transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [ENTER_OFFSET, 0] }) }],
          },
        ]}>
        <View style={styles.row}>
          <BannerIcon icon={icon} type={type} accent={palette.accent} testID={testID} />
          <BannerContent title={title} message={message} titleStyle={titleStyle} messageStyle={messageStyle} palette={palette}>
            {children}
          </BannerContent>
          <BannerCloseButton
            dismissible={dismissible}
            onClose={onClose}
            isIOS={isIOS}
            palette={palette}
            testID={testID}
            onPress={close}
          />
        </View>
        <BannerActions actions={actions} testID={testID} isIOS={isIOS} palette={palette} />
      </Animated.View>
    );
  },
);

Banner.displayName = 'Banner';
