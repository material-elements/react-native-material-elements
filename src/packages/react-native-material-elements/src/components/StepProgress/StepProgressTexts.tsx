import React from 'react';
import { Text, TextStyle } from 'react-native';
import { styles } from './StepProgress.styles';
import { StepProgressStep, StepProgressStepState } from './StepProgress.types';
import { getLabelColor, StepProgressTheme } from './StepProgress.utils';

interface StepProgressTextsProps {
  testID: string;
  step: StepProgressStep;
  index: number;
  state: StepProgressStepState;
  isVertical: boolean;
  theme: StepProgressTheme;
}

export const StepProgressTexts = ({ testID, step, index, state, isVertical, theme }: StepProgressTextsProps) => {
  const labelStyle: TextStyle = {
    fontSize: theme.labelSize,
    fontFamily: theme.fontFamily,
    fontWeight: state === 'active' ? '600' : '500',
    color: getLabelColor(state, theme),
    ...(isVertical && { lineHeight: theme.markerSize }),
  };
  const descriptionStyle: TextStyle = {
    fontSize: theme.descriptionSize,
    fontFamily: theme.fontFamily,
    color: theme.descriptionColor,
  };

  return (
    <>
      <Text testID={`${testID}-label-${index}`} style={[labelStyle, !isVertical && styles.horizontalLabel]}>
        {step.label}
      </Text>
      {!!step.description && (
        <Text testID={`${testID}-description-${index}`} style={[descriptionStyle, !isVertical && styles.horizontalDescription]}>
          {step.description}
        </Text>
      )}
    </>
  );
};
