import React, { useEffect, useRef, useState } from 'react';
import { Animated, GestureResponderEvent, LayoutChangeEvent, View } from 'react-native';
import { useDesign } from '../../libraries';
import { accordionSummaryStyles } from './Accordion.style';
import { AccordionSummaryProps } from './Accordion.types';
import { AccordionSummaryHeader } from './AccordionSummaryHeader';
import { ACCORDION_DETAILS_DEFAULT_EXPANDED } from './constants';
import { useAccordionAnimation } from './useAccordionAnimation';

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
      accordionDetailsOpacityDuration,
      defaultExpanded = ACCORDION_DETAILS_DEFAULT_EXPANDED,
      rotateAnimationDuration,
      heightValueAnimationDuration,
      rotateAnimationRange,
      headerTestId,
      design,
      onPressIn,
      onPressOut,
      ...props
    },
    ref,
  ) => {
    const [isActive, setIsActive] = useState<boolean>(false);
    const [measuredHeight, setMeasuredHeight] = useState<number | null>(null);
    const accordionContentRef = useRef<View>(null);
    const isIOS = useDesign(design) === 'ios';

    const { heightValue, opacityValue, rotateInterpolate } = useAccordionAnimation({
      isActive,
      measuredHeight,
      isIOS,
      hasExpandIcon: !!expandIcon,
      onExpand,
      rotateAnimationRange,
      accordionDetailsOpacityDuration,
      rotateAnimationDuration,
      heightValueAnimationDuration,
    });

    useEffect(() => {
      setIsActive(defaultExpanded);
    }, [defaultExpanded]);

    useEffect(() => {
      setMeasuredHeight(null);
    }, [accordionDetails]);

    const onPress = (event: GestureResponderEvent) => {
      if (typeof accordionSummaryOnPressHandler === 'function') {
        accordionSummaryOnPressHandler(event);
      }
      setIsActive(!isActive);
    };

    const onContentLayout = (event: LayoutChangeEvent) => {
      if (measuredHeight === null) {
        setMeasuredHeight(event.nativeEvent.layout.height);
      }
    };

    return (
      <View ref={ref}>
        <AccordionSummaryHeader
          style={style}
          expandIcon={expandIcon}
          summaryChildWrapperStyles={summaryChildWrapperStyles}
          expandIconWrapperStyles={expandIconWrapperStyles}
          topBorder={topBorder}
          bottomBorder={bottomBorder}
          startAdornment={startAdornment}
          startAdornmentContainerStyle={startAdornmentContainerStyle}
          childrenWrapperStyles={childrenWrapperStyles}
          onPress={onPress}
          disabled={disabled}
          headerTestId={headerTestId}
          onPressIn={onPressIn}
          onPressOut={onPressOut}
          isIOS={isIOS}
          isActive={isActive}
          rotateInterpolate={rotateInterpolate}
          touchableProps={props}>
          {children}
        </AccordionSummaryHeader>
        <Animated.View
          accessibilityElementsHidden={!isActive}
          importantForAccessibility={isActive ? 'auto' : 'no-hide-descendants'}
          style={[{ height: heightValue, opacity: opacityValue }, accordionSummaryStyles.accordionDetailsContainer]}>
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
