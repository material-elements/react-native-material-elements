import React from 'react';
import { Pressable, View, ViewStyle } from 'react-native';
import { IOS_PRESSED_OPACITY } from '../../libraries';
import { CONNECTOR_GAP, styles } from './StepProgress.styles';
import { StepProgressProps, StepProgressStep, StepProgressStepState } from './StepProgress.types';
import { getStepAccessibilityProps, getStepStyle, StepProgressTheme } from './StepProgress.utils';
import { StepProgressMarker } from './StepProgressMarker';
import { StepProgressTexts } from './StepProgressTexts';

interface ConnectorProps {
  testID: string;
  index: number;
  isVertical: boolean;
  isFilled: boolean;
  theme: StepProgressTheme;
}

const StepProgressConnector = ({ testID, index, isVertical, isFilled, theme }: ConnectorProps) => {
  const { markerSize, thickness } = theme;
  const connectorStyle: ViewStyle = {
    backgroundColor: (isFilled ? theme.accentColor : theme.connectorColor) as string,
    ...(isVertical
      ? { width: thickness }
      : {
          top: markerSize / 2 - thickness / 2,
          height: thickness,
          marginStart: markerSize / 2 + CONNECTOR_GAP,
          marginEnd: markerSize / 2 + CONNECTOR_GAP,
        }),
  };

  return (
    <View
      testID={`${testID}-connector-${index}`}
      pointerEvents="none"
      style={[isVertical ? styles.verticalConnector : styles.horizontalConnector, connectorStyle]}
    />
  );
};

export interface StepProgressItemProps {
  testID: string;
  step: StepProgressStep;
  index: number;
  total: number;
  state: StepProgressStepState;
  isVertical: boolean;
  theme: StepProgressTheme;
  onStepPress?: StepProgressProps['onStepPress'];
}

const StepProgressItemComponent = ({
  testID,
  step,
  index,
  total,
  state,
  isVertical,
  theme,
  onStepPress,
}: StepProgressItemProps) => {
  const { isIOS } = theme;
  const isLast = index === total - 1;
  const isPressable = !!onStepPress && !step.disabled;
  const connector = !isLast && (
    <StepProgressConnector testID={testID} index={index} isVertical={isVertical} isFilled={state === 'completed'} theme={theme} />
  );
  const marker = <StepProgressMarker testID={testID} step={step} index={index} state={state} theme={theme} />;
  const texts = (
    <StepProgressTexts testID={testID} step={step} index={index} state={state} isVertical={isVertical} theme={theme} />
  );

  const body = isVertical ? (
    <>
      <View style={styles.verticalRail}>
        {marker}
        {connector}
      </View>
      <View style={[styles.verticalContent, !isLast && styles.verticalContentSpaced]}>{texts}</View>
    </>
  ) : (
    <>
      {connector}
      {marker}
      {texts}
    </>
  );

  const stepProps = getStepAccessibilityProps({ step, index, total, state, isPressable, testID });
  const stepStyle = getStepStyle({ isVertical, disabled: step.disabled, isIOS });

  if (!isPressable) {
    return (
      <View {...stepProps} style={stepStyle}>
        {body}
      </View>
    );
  }

  return (
    <Pressable
      {...stepProps}
      onPress={() => onStepPress(index, step)}
      android_ripple={isIOS ? undefined : { color: 'rgba(0,0,0,0.12)' }}
      style={({ pressed }) => [...stepStyle, isIOS && pressed && { opacity: IOS_PRESSED_OPACITY }]}>
      {body}
    </Pressable>
  );
};

export const StepProgressItem = React.memo(StepProgressItemComponent);
