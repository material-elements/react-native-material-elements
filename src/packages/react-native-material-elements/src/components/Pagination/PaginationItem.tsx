import React, { useEffect, useMemo, useRef } from 'react';
import { Animated } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { BaseButton } from '../Button/BaseButton';
import { Text } from '../Typography';
import { iosPaginationItemLabelStyles, iosPaginationItemStyles, paginationItemStyles, styles } from './Pagination.style';
import { PaginationItemProps } from './Pagination.types';

export const ANIMATION_DURATION = 200;

export const PaginationItem: React.FC<PaginationItemProps> = ({
  style,
  page,
  active,
  disabled,
  themeColorScheme,
  color,
  testID = 'pagination-item-test-id',
  shape = 'circular',
  variant = 'text',
  rippleBackgroundColor = '#fefefe2f',
  design,
  ...props
}) => {
  const isActive = useRef(new Animated.Value(0)).current;
  const themeColors = useThemeColorsSelector();
  const isIOS = useDesign(design) === 'ios';
  const iosColors = useIOSColors();

  useEffect(() => {
    if (active) {
      Animated.timing(isActive, {
        toValue: 1,
        duration: ANIMATION_DURATION,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(isActive, {
        toValue: 0,
        duration: ANIMATION_DURATION,
        useNativeDriver: true,
      }).start();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const paginationItemS = useMemo(
    () =>
      isIOS
        ? iosPaginationItemStyles({ color, isActive, iosColors, shape, variant, disabled })
        : paginationItemStyles({ color, isActive, colors: themeColors, shape, variant, disabled, themeColorScheme }),
    [color, isActive, themeColors, shape, variant, disabled, themeColorScheme, isIOS, iosColors],
  );

  return (
    <BaseButton
      rippleProps={{ rippleStyles: { backgroundColor: rippleBackgroundColor } }}
      style={[styles.paginationItem, paginationItemS, style]}
      disabled={disabled}
      design={design}
      testID={`${testID}-${page}`}
      {...props}>
      <Text style={isIOS ? iosPaginationItemLabelStyles({ color, iosColors, active }) : undefined}>{page}</Text>
    </BaseButton>
  );
};
