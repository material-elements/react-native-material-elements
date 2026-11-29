import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  GestureResponderEvent,
  I18nManager,
  LayoutChangeEvent,
  TouchableWithoutFeedback,
  View,
  ViewStyle,
} from 'react-native';
import { useReducedMotion, useRestyle, useThemedProps } from '../../hooks';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { Box } from '../Box';
import {
  IOS_ACCORDION_ROTATE_ANIMATION_RANGE,
  IOS_ACCORDION_ROTATE_ANIMATION_RANGE_RTL,
  accordionIOSSummaryContainerStyles,
  accordionIOSSummaryStyles,
  accordionSummaryStyles,
} from './Accordion.style';
import { AccordionSummaryProps } from './Accordion.types';
import {
  ACCORDION_DETAILS_DEFAULT_EXPANDED,
  ACCORDION_DETAILS_OPACITY_DURATION,
  HEIGHT_VALUE_ANIMATION_DURATION,
  ROTATE_ANIMATION_DURATION,
  ROTATE_ANIMATION_RANGE,
} from './constants';

export const AccordionSummary = React.forwardRef<View, AccordionSummaryProps>(
  (
    {
      style,
      children,
      expandIcon,
      summaryChildWrapperStyles,
      expandIconWrapperStyles,
      accordionDetails,
      accordionWrapperStyles,
      topBorder,
      bottomBorder,
      onExpand,
      startAdornment,
      startAdornmentContainerStyle,
      childrenWrapperStyles,
      onPress: accordionSummaryOnPressHandler,
      disabled,
      accordionDetailsOpacityDuration = ACCORDION_DETAILS_OPACITY_DURATION,
      defaultExpanded = ACCORDION_DETAILS_DEFAULT_EXPANDED,
      rotateAnimationDuration = ROTATE_ANIMATION_DURATION,
      heightValueAnimationDuration = HEIGHT_VALUE_ANIMATION_DURATION,
      rotateAnimationRange,
      headerTestId,
      design,
      onPressIn,
      onPressOut,
      ...props
    },
    ref,
  ) => {
    const rotationValue = useRef(new Animated.Value(0)).current;
    const heightValue = useRef(new Animated.Value(0)).current;
    const accordionDetailsOpacityValue = useRef(new Animated.Value(0)).current;

    const [isActive, setIsActive] = useState<boolean>(false);
    const [measuredHeight, setMeasuredHeight] = useState<number | null>(null);
    const accordionContentRef = useRef<View>(null);
    const themeColor = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const isIOS = useDesign(design) === 'ios';
    const [pressed, setPressed] = useState(false);
    const reducedMotion = useReducedMotion();
    const isRTL = I18nManager.isRTL;

    const { expandIcon: expandThemedIcon, startAdornment: startThemedAdornment } = useThemedProps({
      expandIcon,
      startAdornment,
    });

    const { getStyleFromProps } = useRestyle(props);

    const summaryWrapperStyles = useMemo(() => {
      if (isIOS) {
        return accordionIOSSummaryContainerStyles({ colors: iosColors, pressed, topBorder, bottomBorder });
      }

      let styles: ViewStyle = {};
      if (topBorder) {
        styles.borderTopWidth = 1;
        styles.borderTopColor = themeColor.gray[300];
      }

      if (bottomBorder) {
        styles.borderBottomColor = themeColor.gray[300];
        styles.borderBottomWidth = 1;
      }

      return styles;
    }, [isIOS, iosColors, pressed, topBorder, bottomBorder, themeColor]);

    useEffect(() => {
      const animations: Animated.CompositeAnimation[] = [];

      animations.push(
        Animated.timing(rotationValue, {
          toValue: isActive ? 1 : 0,
          duration: reducedMotion ? 0 : rotateAnimationDuration,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      );

      if (measuredHeight !== null) {
        animations.push(
          Animated.timing(heightValue, {
            toValue: isActive ? measuredHeight : 0,
            duration: reducedMotion ? 0 : heightValueAnimationDuration,
            easing: Easing.ease,
            // height and opacity share one animated view that also drives layout, so the native driver cannot be used
            useNativeDriver: false,
          }),
          Animated.timing(accordionDetailsOpacityValue, {
            toValue: isActive ? 1 : 0,
            duration: reducedMotion ? 0 : accordionDetailsOpacityDuration,
            easing: Easing.ease,
            useNativeDriver: false,
          }),
        );
      }

      Animated.parallel(animations).start();

      if (isActive && !!onExpand && typeof onExpand === 'function') {
        onExpand();
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isActive, rotationValue, heightValue, accordionDetailsOpacityValue, measuredHeight, reducedMotion]);

    useEffect(() => {
      setIsActive(defaultExpanded);
    }, [defaultExpanded]);

    const onPress = (event: GestureResponderEvent) => {
      if (!!accordionSummaryOnPressHandler && typeof accordionSummaryOnPressHandler === 'function') {
        accordionSummaryOnPressHandler(event);
      }
      setIsActive(!isActive);
    };

    const rotateInterpolate = rotationValue.interpolate({
      inputRange: [0, 1],
      outputRange:
        rotateAnimationRange ??
        (isIOS && !expandIcon
          ? isRTL
            ? IOS_ACCORDION_ROTATE_ANIMATION_RANGE_RTL
            : IOS_ACCORDION_ROTATE_ANIMATION_RANGE
          : ROTATE_ANIMATION_RANGE),
    });

    const onContentLayout = (event: LayoutChangeEvent) => {
      const { height } = event.nativeEvent.layout;
      if (measuredHeight === null) {
        setMeasuredHeight(height);
      }
    };

    useEffect(() => {
      setMeasuredHeight(null);
    }, [accordionDetails]);

    return (
      <View ref={ref}>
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
          {...props}>
          <View
            style={[
              accordionSummaryStyles.accordionSummaryWrapperContainer,
              ...(isIOS ? [accordionIOSSummaryStyles.summary] : []),
              summaryWrapperStyles,
              getStyleFromProps(),
              style,
            ]}
            testID={headerTestId}>
            <View
              style={[
                accordionSummaryStyles.accordionSummaryChildWrapper,
                ...(isIOS ? [accordionIOSSummaryStyles.childWrapper] : []),
                summaryChildWrapperStyles,
              ]}>
              {startAdornment && (
                <View
                  style={[
                    accordionSummaryStyles.startAdornmentContainer,
                    ...(isIOS ? [accordionIOSSummaryStyles.startAdornment] : []),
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
                ...(isIOS ? [accordionIOSSummaryStyles.expandIconWrapper] : []),
                { transform: [{ rotate: rotateInterpolate }] },
                expandIconWrapperStyles,
              ]}>
              {expandThemedIcon ??
                (isIOS ? (
                  <View
                    style={[
                      accordionIOSSummaryStyles.chevron,
                      isRTL && accordionIOSSummaryStyles.chevronRTL,
                      { borderColor: iosColors.tertiaryLabel },
                    ]}
                  />
                ) : null)}
            </Animated.View>
          </View>
        </TouchableWithoutFeedback>
        <Animated.View
          accessibilityElementsHidden={!isActive}
          importantForAccessibility={isActive ? 'auto' : 'no-hide-descendants'}
          style={[
            { height: heightValue, opacity: accordionDetailsOpacityValue },
            accordionSummaryStyles.accordionDetailsContainer,
          ]}>
          <View
            ref={accordionContentRef}
            style={[accordionSummaryStyles.accordionDetailsWrapper, { height: measuredHeight }, accordionWrapperStyles]}>
            {accordionDetails}
          </View>
        </Animated.View>
        {measuredHeight === null && (
          <View style={accordionSummaryStyles.hiddenView} onLayout={onContentLayout}>
            {accordionDetails}
          </View>
        )}
      </View>
    );
  },
);

AccordionSummary.displayName = 'AccordionSummary';
