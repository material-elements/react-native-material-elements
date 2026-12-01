import React, { useMemo, useState } from 'react';
import { Animated, I18nManager, TouchableWithoutFeedback, View } from 'react-native';
import { useRestyle, useThemedProps } from '../../hooks';
import { useIOSColors, useThemeColorsSelector } from '../../libraries';
import { Box } from '../Box';
import { accordionIOSSummaryContainerStyles, accordionIOSSummaryStyles, accordionSummaryStyles } from './Accordion.style';
import { AccordionSummaryProps } from './Accordion.types';
import { getMaterialSummaryBorderStyles, iosOnly } from './Accordion.utils';

type HeaderOwnProps = Pick<
  AccordionSummaryProps,
  | 'style'
  | 'children'
  | 'expandIcon'
  | 'summaryChildWrapperStyles'
  | 'expandIconWrapperStyles'
  | 'topBorder'
  | 'bottomBorder'
  | 'startAdornment'
  | 'startAdornmentContainerStyle'
  | 'childrenWrapperStyles'
  | 'onPress'
  | 'disabled'
  | 'headerTestId'
  | 'onPressIn'
  | 'onPressOut'
>;

interface AccordionSummaryHeaderProps extends HeaderOwnProps {
  isIOS: boolean;
  isActive: boolean;
  rotateInterpolate: Animated.AnimatedInterpolation<string>;
  touchableProps: Omit<React.ComponentPropsWithRef<typeof TouchableWithoutFeedback>, keyof HeaderOwnProps | 'ref'>;
}

export const AccordionSummaryHeader: React.FC<AccordionSummaryHeaderProps> = ({
  style,
  children,
  expandIcon,
  summaryChildWrapperStyles,
  expandIconWrapperStyles,
  topBorder,
  bottomBorder,
  startAdornment,
  startAdornmentContainerStyle,
  childrenWrapperStyles,
  onPress,
  disabled,
  headerTestId,
  onPressIn,
  onPressOut,
  isIOS,
  isActive,
  rotateInterpolate,
  touchableProps,
}) => {
  const themeColor = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const [pressed, setPressed] = useState(false);
  const isRTL = I18nManager.isRTL;
  const { expandIcon: expandThemedIcon, startAdornment: startThemedAdornment } = useThemedProps({ expandIcon, startAdornment });
  const { getStyleFromProps } = useRestyle(touchableProps);

  const summaryWrapperStyles = useMemo(
    () =>
      isIOS
        ? accordionIOSSummaryContainerStyles({ colors: iosColors, pressed, topBorder, bottomBorder })
        : getMaterialSummaryBorderStyles(topBorder, bottomBorder, themeColor.gray[300]),
    [isIOS, iosColors, pressed, topBorder, bottomBorder, themeColor],
  );

  const defaultIcon = isIOS ? (
    <View
      style={[
        accordionIOSSummaryStyles.chevron,
        isRTL && accordionIOSSummaryStyles.chevronRTL,
        { borderColor: iosColors.tertiaryLabel },
      ]}
    />
  ) : null;

  return (
    <TouchableWithoutFeedback
      onPress={onPress}
      disabled={disabled}
      accessible
      accessibilityRole="button"
      accessibilityLabel={typeof children === 'string' ? children : undefined}
      accessibilityState={{ expanded: isActive, disabled: !!disabled }}
      onPressIn={event => {
        setPressed(true);
        onPressIn?.(event);
      }}
      onPressOut={event => {
        setPressed(false);
        onPressOut?.(event);
      }}
      {...touchableProps}>
      <View
        style={[
          accordionSummaryStyles.accordionSummaryWrapperContainer,
          ...iosOnly(isIOS, accordionIOSSummaryStyles.summary),
          summaryWrapperStyles,
          getStyleFromProps(),
          style,
        ]}
        testID={headerTestId}>
        <View
          style={[
            accordionSummaryStyles.accordionSummaryChildWrapper,
            ...iosOnly(isIOS, accordionIOSSummaryStyles.childWrapper),
            summaryChildWrapperStyles,
          ]}>
          {startAdornment && (
            <View
              style={[
                accordionSummaryStyles.startAdornmentContainer,
                ...iosOnly(isIOS, accordionIOSSummaryStyles.startAdornment),
                startAdornmentContainerStyle,
              ]}>
              {startThemedAdornment}
            </View>
          )}
          <Box style={[accordionSummaryStyles.accordionSummaryChildrenWrapper, childrenWrapperStyles]}>{children}</Box>
        </View>
        <Animated.View
          style={[
            accordionSummaryStyles.accordionSummaryExpandIconWrapper,
            ...iosOnly(isIOS, accordionIOSSummaryStyles.expandIconWrapper),
            { transform: [{ rotate: rotateInterpolate }] },
            expandIconWrapperStyles,
          ]}>
          {expandThemedIcon ?? defaultIcon}
        </Animated.View>
      </View>
    </TouchableWithoutFeedback>
  );
};
