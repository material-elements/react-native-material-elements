import React from 'react';
import { ColorValue, StyleProp, ViewProps, ViewStyle } from 'react-native';
import { Design } from '../../libraries';
import { BaseStyles } from '../../libraries/style/styleTypes';

export type StepProgressOrientation = 'horizontal' | 'vertical';

/**
 * Visual state of a step.
 */
export type StepProgressStepState = 'pending' | 'active' | 'completed' | 'error';

export interface StepProgressStep {
  /**
   * Title of the step.
   */
  label: string;
  /**
   * Secondary text rendered below the label.
   */
  description?: string;
  /**
   * Replaces the step number inside the marker. Completed and error steps keep their check and `!` markers.
   * A function receives the state of the step.
   */
  icon?: React.ReactNode | ((state: StepProgressStepState) => React.ReactNode);
  /**
   * Marks the step as completed regardless of `activeStep`.
   */
  completed?: boolean;
  /**
   * Marks the step as failed. The error state wins over the completed and active states.
   */
  error?: boolean;
  /**
   * Prevents `onStepPress` for the step and dims it.
   */
  disabled?: boolean;
}

export interface StepProgressProps extends Omit<ViewProps, 'children' | 'style'> {
  /**
   * The steps to render.
   */
  steps: StepProgressStep[];
  /**
   * Zero based index of the current step. Steps before it are completed, `steps.length` completes every step.
   */
  activeStep?: number;
  /**
   * Layout direction of the steps.
   */
  orientation?: StepProgressOrientation;
  /**
   * Marks every step as completed.
   */
  completed?: boolean;
  /**
   * Called with the index and the step when a step is pressed. Steps are only pressable when it is provided.
   */
  onStepPress?: (index: number, step: StepProgressStep) => void;
  /**
   * Color of the active and completed markers and connectors. Defaults to the theme primary color (iOS design: system blue).
   */
  color?: ColorValue;
  /**
   * Color of the error marker and label. Defaults to the theme red color (iOS design: system red).
   */
  errorColor?: ColorValue;
  /**
   * Styles of the container.
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Additional styles of the container using the base styles.
   */
  sx?: BaseStyles;
  /**
   * Visual language of the component. Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
