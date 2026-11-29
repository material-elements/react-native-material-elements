import React, { useMemo } from 'react';
import { ActivityIndicator as RnActivityIndicator, Platform, View } from 'react-native';
import { ActivityIndicatorProps } from './ActivityIndicator.types';
import { getActivityIndicatorColor } from './ActivityIndicator.styles';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { IOSActivityIndicator } from './IOSActivityIndicator';

export const ActivityIndicator = React.forwardRef<RnActivityIndicator, ActivityIndicatorProps>(
  ({ variant = 'gray', color, switchMode = true, design: designProp, ...props }, ref) => {
    const themeColors = useThemeColorsSelector();
    const design = useDesign(designProp);
    const iosColors = useIOSColors();

    const activityColor = useMemo(
      () => getActivityIndicatorColor({ variant, colors: themeColors, switchMode }),
      [themeColors, variant, switchMode],
    );

    if (design === 'ios') {
      const iosColor = color ?? (variant === 'gray' ? iosColors.gray : activityColor);

      // iOS already renders the native UIActivityIndicatorView, other platforms need the spokes drawn.
      if (Platform.OS !== 'ios') {
        const { size, animating, hidesWhenStopped, ...viewProps } = props;
        return (
          <IOSActivityIndicator
            ref={ref as unknown as React.Ref<View>}
            size={size}
            color={iosColor}
            animating={animating}
            hidesWhenStopped={hidesWhenStopped}
            {...viewProps}
          />
        );
      }

      return <RnActivityIndicator ref={ref} color={iosColor} {...props} />;
    }

    return <RnActivityIndicator ref={ref} color={color ?? activityColor} {...props} />;
  },
);
