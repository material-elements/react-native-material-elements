import { ColorValue, ViewStyle } from 'react-native';
import { IOS_DISABLED_OPACITY, IOSColors, iosFont, iosFontFamily } from '../../libraries';
import { Theme } from '../../libraries/types';
import { generateElementStyles } from '../../utils';
import { CONNECTOR_THICKNESS, MARKER_SIZE, styles } from './StepProgress.styles';
import { StepProgressProps, StepProgressStep, StepProgressStepState } from './StepProgress.types';

const MATERIAL_DISABLED_OPACITY = 0.38;

export type StepProgressTheme = {
  isIOS: boolean;
  markerSize: number;
  thickness: number;
  accentColor: ColorValue;
  failureColor: ColorValue;
  pendingMarkerColor: ColorValue;
  connectorColor: ColorValue;
  labelSize: number;
  descriptionSize: number;
  fontFamily?: string;
  labelColor: ColorValue;
  mutedLabelColor: ColorValue;
  descriptionColor: ColorValue;
  pendingTextColor?: ColorValue;
};

type ThemeArgs = Pick<StepProgressProps, 'color' | 'errorColor'> & {
  isIOS: boolean;
  iosColors: IOSColors;
  themeColors: Theme;
  themeFont: Record<string, number>;
};

export const getStepProgressTheme = ({
  isIOS,
  color,
  errorColor,
  iosColors,
  themeColors,
  themeFont,
}: ThemeArgs): StepProgressTheme => {
  const platform = isIOS
    ? {
        markerSize: MARKER_SIZE.ios,
        thickness: CONNECTOR_THICKNESS.ios,
        accent: iosColors.blue,
        failure: iosColors.red,
        pendingMarkerColor: iosColors.fill,
        connectorColor: iosColors.separator,
        labelSize: iosFont.subhead,
        descriptionSize: iosFont.caption1,
        fontFamily: iosFontFamily,
        labelColor: iosColors.label,
        mutedLabelColor: iosColors.secondaryLabel,
        descriptionColor: iosColors.secondaryLabel,
        pendingTextColor: iosColors.secondaryLabel,
      }
    : {
        markerSize: MARKER_SIZE.material,
        thickness: CONNECTOR_THICKNESS.material,
        accent: themeColors.primary[500],
        failure: themeColors.red[500],
        pendingMarkerColor: themeColors.gray[400],
        connectorColor: themeColors.gray[300],
        labelSize: themeFont['text-sm'],
        descriptionSize: themeFont['text-xs'],
        fontFamily: undefined,
        labelColor: themeColors.gray[900],
        mutedLabelColor: themeColors.gray[600],
        descriptionColor: themeColors.gray[600],
        pendingTextColor: undefined,
      };
  const { accent, failure, ...rest } = platform;

  return { isIOS, accentColor: color ?? accent, failureColor: errorColor ?? failure, ...rest };
};

export const resolveActiveStep = (activeStep: number) => (Number.isFinite(activeStep) ? activeStep : 0);

export const getStepState = (
  step: StepProgressStep,
  index: number,
  current: number,
  completed: boolean,
): StepProgressStepState => {
  if (step.error) {
    return 'error';
  }
  if (completed || step.completed || index < current) {
    return 'completed';
  }
  return index === current ? 'active' : 'pending';
};

export const getProgressValue = (stepCount: number, current: number) => ({
  min: 1,
  max: stepCount,
  now: Math.min(Math.max(current + 1, 1), Math.max(stepCount, 1)),
});

export const getMarkerColor = (state: StepProgressStepState, theme: StepProgressTheme): ColorValue =>
  ({
    error: theme.failureColor,
    pending: theme.pendingMarkerColor,
    active: theme.accentColor,
    completed: theme.accentColor,
  }[state]);

export const getLabelColor = (state: StepProgressStepState, theme: StepProgressTheme): ColorValue => {
  if (state === 'error') {
    return theme.failureColor;
  }
  return state === 'pending' ? theme.mutedLabelColor : theme.labelColor;
};

type StepAccessibilityArgs = {
  step: StepProgressStep;
  index: number;
  total: number;
  state: StepProgressStepState;
  isPressable: boolean;
  testID: string;
};

export const getStepAccessibilityProps = ({ step, index, total, state, isPressable, testID }: StepAccessibilityArgs) => {
  const stateText = state === 'active' ? 'current' : state;
  const description = step.description ? `, ${step.description}` : '';

  return {
    testID: `${testID}-step-${index}`,
    accessible: true,
    accessibilityRole: isPressable ? ('button' as const) : undefined,
    accessibilityLabel: `${step.label}${description}, step ${index + 1} of ${total}, ${stateText}`,
    accessibilityState: { selected: state === 'active', disabled: !!step.disabled },
  };
};

type StepStyleArgs = { isVertical: boolean; disabled?: boolean; isIOS: boolean };

export const getStepStyle = ({ isVertical, disabled, isIOS }: StepStyleArgs): ViewStyle[] => [
  isVertical ? styles.verticalStep : styles.horizontalStep,
  disabled ? { opacity: isIOS ? IOS_DISABLED_OPACITY : MATERIAL_DISABLED_OPACITY } : {},
];

type ContainerStyleArgs = Pick<StepProgressProps, 'style' | 'sx'> & { isVertical: boolean };

export const getContainerStyle = ({ isVertical, style, sx }: ContainerStyleArgs) => [
  !isVertical && styles.horizontalContainer,
  style,
  sx && generateElementStyles(sx),
];
