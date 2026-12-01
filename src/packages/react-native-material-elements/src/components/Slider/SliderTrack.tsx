import React, { useMemo } from 'react';
import { View } from 'react-native';
import { MARK_SIZE, styles } from './Slider.styles';
import { getPosition, SliderBounds, SliderMetrics } from './Slider.helpers';
import { SliderProps } from './Slider.types';
import { getMarks } from './Slider.utils';

interface SliderTrackProps {
  testID: string;
  metrics: SliderMetrics;
  bounds: SliderBounds;
  step: number;
  showMarks: boolean;
  usableWidth: number;
  fillStart: number;
  fillEnd: number;
  activeColor: SliderProps['color'];
  inactiveColor: SliderProps['trackColor'];
}

export const SliderTrack = ({
  testID,
  metrics,
  bounds,
  step,
  showMarks,
  usableWidth,
  fillStart,
  fillEnd,
  activeColor,
  inactiveColor,
}: SliderTrackProps) => {
  const trackTop = (metrics.height - metrics.track) / 2;
  const markValues = useMemo(
    () => (showMarks ? getMarks(bounds.min, bounds.max, step) : []),
    [showMarks, bounds.min, bounds.max, step],
  );

  return (
    <>
      <View
        testID={`${testID}-track`}
        style={[
          styles.track,
          { top: trackTop, height: metrics.track, borderRadius: metrics.track / 2, backgroundColor: inactiveColor },
        ]}
      />
      <View
        testID={`${testID}-fill`}
        style={[
          styles.fill,
          {
            top: trackTop,
            start: fillStart,
            width: Math.max(fillEnd - fillStart, 0),
            height: metrics.track,
            borderRadius: metrics.track / 2,
            backgroundColor: activeColor,
          },
        ]}
      />
      {markValues.map((mark, index) => {
        const position = getPosition(mark, bounds, usableWidth, metrics);
        const isFilled = position >= fillStart && position <= fillEnd;
        const markColor = isFilled ? 'rgba(255,255,255,0.7)' : activeColor;
        return (
          <View
            key={index}
            testID={`${testID}-mark-${index}`}
            style={[
              styles.mark,
              {
                start: position - MARK_SIZE / 2,
                top: (metrics.height - MARK_SIZE) / 2,
                backgroundColor: markColor,
              },
            ]}
          />
        );
      })}
    </>
  );
};
