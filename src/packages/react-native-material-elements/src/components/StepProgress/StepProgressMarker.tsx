import React from 'react';
import { Text, TextStyle, View } from 'react-native';
import { styles } from './StepProgress.styles';
import { StepProgressStep, StepProgressStepState } from './StepProgress.types';
import { getMarkerColor, StepProgressTheme } from './StepProgress.utils';

interface StepProgressMarkerProps {
  testID: string;
  step: StepProgressStep;
  index: number;
  state: StepProgressStepState;
  theme: StepProgressTheme;
}

const resolveIcon = (icon: StepProgressStep['icon'], state: StepProgressStepState) =>
  typeof icon === 'function' ? icon(state) : icon;

const getMarkerContent = ({ testID, step, index, state, theme }: StepProgressMarkerProps) => {
  const { markerSize, fontFamily, pendingTextColor } = theme;
  const textStyle: TextStyle = {
    fontSize: markerSize * 0.5,
    fontFamily,
    ...(state === 'pending' && pendingTextColor && { color: pendingTextColor as string }),
  };
  const icon = resolveIcon(step.icon, state);

  if (state === 'completed') {
    return (
      <View
        testID={`${testID}-check-${index}`}
        style={[styles.check, { width: markerSize * 0.28, height: markerSize * 0.5, marginTop: -markerSize * 0.08 }]}
      />
    );
  }
  if (state === 'error') {
    return <Text style={[styles.markerText, textStyle]}>!</Text>;
  }
  if (icon !== undefined && icon !== null) {
    return icon;
  }
  return <Text style={[styles.markerText, textStyle]}>{index + 1}</Text>;
};

export const StepProgressMarker = (props: StepProgressMarkerProps) => {
  const { testID, index, state, theme } = props;
  const { markerSize } = theme;

  return (
    <View
      testID={`${testID}-marker-${index}`}
      style={[
        styles.marker,
        { width: markerSize, height: markerSize, borderRadius: markerSize / 2, backgroundColor: getMarkerColor(state, theme) },
      ]}>
      {getMarkerContent(props)}
    </View>
  );
};
