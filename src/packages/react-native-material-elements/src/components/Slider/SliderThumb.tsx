import React from 'react';
import { AccessibilityActionEvent, Text, View } from 'react-native';
import { iosFont, iosFontFamily, IOSColors } from '../../libraries';
import { LABEL_WIDTH, styles } from './Slider.styles';
import { getThumbAccessibilityProps, getThumbStyle, SliderBounds, SliderMetrics } from './Slider.helpers';
import { SliderProps } from './Slider.types';
import { formatSliderValue } from './Slider.utils';

interface SliderThumbLabelProps {
  testID: string;
  text: string;
  isIOS: boolean;
  metrics: SliderMetrics;
  activeColor: SliderProps['color'];
  iosColors: IOSColors;
  fontSize: number;
}

const SliderThumbLabel = ({ testID, text, isIOS, metrics, activeColor, iosColors, fontSize }: SliderThumbLabelProps) => (
  <View testID={testID} style={[styles.labelWrapper, { bottom: metrics.thumb + 4, start: (metrics.thumb - LABEL_WIDTH) / 2 }]}>
    <View style={isIOS ? undefined : [styles.bubble, { backgroundColor: activeColor }]}>
      <Text
        allowFontScaling={false}
        style={
          isIOS
            ? { color: iosColors.secondaryLabel, fontSize: iosFont.footnote, fontFamily: iosFontFamily }
            : [styles.bubbleText, { fontSize }]
        }>
        {text}
      </Text>
    </View>
  </View>
);

export interface SliderThumbProps {
  testID: string;
  index: number;
  value: number;
  center: number;
  bounds: SliderBounds;
  metrics: SliderMetrics;
  isIOS: boolean;
  isRange: boolean;
  isActive: boolean;
  isLabelVisible: boolean;
  disabled: boolean;
  activeColor: SliderProps['color'];
  handleColor: SliderProps['thumbColor'];
  iosColors: IOSColors;
  labelFontSize: number;
  formatValue?: SliderProps['formatValue'];
  onAccessibilityAction: (thumb: number, event: AccessibilityActionEvent) => void;
}

const SliderThumbComponent = ({
  testID,
  index,
  value,
  center,
  bounds,
  metrics,
  isIOS,
  isRange,
  isActive,
  isLabelVisible,
  disabled,
  activeColor,
  handleColor,
  iosColors,
  labelFontSize,
  formatValue,
  onAccessibilityAction,
}: SliderThumbProps) => (
  <View
    testID={`${testID}-thumb-${index}`}
    style={[styles.thumb, getThumbStyle({ center, metrics, handleColor, isActive, isIOS })]}
    {...getThumbAccessibilityProps({
      isRange,
      index,
      disabled,
      bounds,
      value,
      formatValue,
      onAction: event => onAccessibilityAction(index, event),
    })}>
    {isLabelVisible && (
      <SliderThumbLabel
        testID={`${testID}-label-${index}`}
        text={formatSliderValue(value, formatValue)}
        isIOS={isIOS}
        metrics={metrics}
        activeColor={activeColor}
        iosColors={iosColors}
        fontSize={labelFontSize}
      />
    )}
  </View>
);

export const SliderThumb = React.memo(SliderThumbComponent);
