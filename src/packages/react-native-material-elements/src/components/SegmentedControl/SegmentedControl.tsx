import React, { useCallback, useState } from 'react';
import { Animated, LayoutChangeEvent, LayoutRectangle, TextStyle, View, ViewStyle } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { useDesign, useIOSColors } from '../../libraries';
import { styles } from './SegmentedControl.styles';
import { getIOSThumbColor, getSegmentHeadingStyle } from './SegmentedControl.utils';
import { SegmentedControlContainer, SegmentedControlContainerProps } from './SegmentedControlContainer';
import {
  SegmentedControlItem,
  SegmentedControlDataInterface,
  SegmentItemPressType,
  SegmentedControlItemProps,
} from './SegmentedControlItem';
import { useThumbBackgroundColor, useThumbTranslateX } from './useSegmentedControlAnimation';

export interface SegmentedControlProps
  extends SegmentedControlContainerProps,
    Pick<SegmentedControlItemProps, 'segmentItemContainerStyles'> {
  /** Array of values to be displayed in the segmented control */
  data: SegmentedControlDataInterface[];
  /** Index of the currently selected segment */
  selectedIndex: number;
  /** Callback triggered when a segment is selected; returns the selected value */
  onChange?: SegmentItemPressType;
  /** Background color for the active segment in dark mode */
  activeSegmentDarkModeBackgroundColor?: string;
  /** Background color for the active segment in light mode */
  activeSegmentLightModeBackgroundColor?: string;
  /** Style to apply to each segment item (e.g., padding, borderRadius) */
  segmentItemStyles?: ViewStyle;
  /**
   * Index of the segment where `segmentItemStyles` should be applied;
   * if undefined, style is applied to all segments
   */
  applySegmentItemStyleIndex?: number;
  /** Text style to apply to each segment label (e.g., fontSize, color) */
  segmentTextStyle?: TextStyle;
  /**
   * Index of the segment where `segmentTextStyle` should be applied;
   * if undefined, style is applied to all segment labels
   */
  applySegmentItemTextStyleIndex?: number;
  /** View styles for animated segment */
  animatedSegmentStyle?: ViewStyle;
  segmentedControlItemTestId?: string;
}

export const SegmentedControl = ({
  data,
  onChange,
  activeSegmentDarkModeBackgroundColor,
  activeSegmentLightModeBackgroundColor,
  segmentItemStyles,
  segmentTextStyle,
  applySegmentItemStyleIndex: _applySegmentItemStyleIndex,
  applySegmentItemTextStyleIndex,
  animatedSegmentStyle,
  segmentItemContainerStyles,
  selectedIndex = 0,
  segmentedControlItemTestId = 'segmented-item',
  design,
  ...props
}: SegmentedControlProps) => {
  const isIOS = useDesign(design) === 'ios';
  const iosColors = useIOSColors();
  const reduceMotion = useReducedMotion();

  const [segmentRect, setSegmentRect] = useState<LayoutRectangle | null>(null);

  const segmentedItemHandler = useCallback(
    (value: Partial<SegmentedControlDataInterface>, index: number) => {
      onChange?.(value, index);
    },
    [onChange],
  );

  const onLayout = useCallback((event: LayoutChangeEvent) => {
    setSegmentRect(event.nativeEvent.layout);
  }, []);

  const backgroundColor = useThumbBackgroundColor({
    reduceMotion,
    lightColor: activeSegmentLightModeBackgroundColor,
    darkColor: activeSegmentDarkModeBackgroundColor,
  });
  const translateX = useThumbTranslateX({ segmentRect, selectedIndex, hasData: data.length > 0, reduceMotion });

  const iosThumbColor = getIOSThumbColor(iosColors, activeSegmentDarkModeBackgroundColor, activeSegmentLightModeBackgroundColor);

  const animatedViewStyles: ViewStyle = {
    backgroundColor: isIOS ? iosThumbColor : backgroundColor,
    width: segmentRect?.width ?? 0,
    transform: [{ translateX }],
  };

  return (
    <SegmentedControlContainer design={design} accessibilityRole="tablist" {...props}>
      <View style={styles.segmentContainer}>
        <Animated.View
          style={[styles.animatedSegmentContainer, animatedViewStyles, isIOS && styles.iosThumb, animatedSegmentStyle]}
        />
        {data.map((value, index) => (
          <SegmentedControlItem
            onLayout={index === 0 ? onLayout : undefined}
            design={design}
            onPress={segmentedItemHandler}
            data={value}
            selected={index === selectedIndex}
            index={index}
            key={index}
            headingStyles={getSegmentHeadingStyle({
              index,
              selectedIndex,
              isIOS,
              iosColors,
              segmentTextStyle,
              applyIndex: applySegmentItemTextStyleIndex,
            })}
            style={segmentItemStyles}
            segmentItemContainerStyles={segmentItemContainerStyles}
            testID={`${segmentedControlItemTestId}-${index}`}
          />
        ))}
      </View>
    </SegmentedControlContainer>
  );
};
