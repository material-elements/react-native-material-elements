import React, { useMemo } from 'react';
import { View } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector, useThemeFontSelector } from '../../libraries';
import { StepProgressProps } from './StepProgress.types';
import { getContainerStyle, getProgressValue, getStepProgressTheme, getStepState, resolveActiveStep } from './StepProgress.utils';
import { StepProgressItem } from './StepProgressItem';

export const StepProgress = React.forwardRef<View, StepProgressProps>(
  (
    {
      steps,
      activeStep = 0,
      orientation = 'horizontal',
      completed = false,
      onStepPress,
      color,
      errorColor,
      style,
      sx,
      design,
      testID = 'step-progress',
      ...props
    },
    ref,
  ) => {
    const isIOS = useDesign(design) === 'ios';
    const iosColors = useIOSColors();
    const themeColors = useThemeColorsSelector();
    const themeFont = useThemeFontSelector();

    const isVertical = orientation === 'vertical';
    const current = resolveActiveStep(activeStep);
    const theme = useMemo(
      () => getStepProgressTheme({ isIOS, color, errorColor, iosColors, themeColors, themeFont }),
      [isIOS, color, errorColor, iosColors, themeColors, themeFont],
    );

    return (
      <View
        {...props}
        ref={ref}
        testID={testID}
        accessibilityValue={getProgressValue(steps.length, current)}
        style={getContainerStyle({ isVertical, style, sx })}>
        {steps.map((step, index) => (
          <StepProgressItem
            key={index}
            testID={testID}
            step={step}
            index={index}
            total={steps.length}
            state={getStepState(step, index, current, completed)}
            isVertical={isVertical}
            theme={theme}
            onStepPress={onStepPress}
          />
        ))}
      </View>
    );
  },
);

StepProgress.displayName = 'StepProgress';
