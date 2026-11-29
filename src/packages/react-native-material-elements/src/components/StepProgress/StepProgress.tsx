import React from 'react';
import { ColorValue, Pressable, Text, TextStyle, View, ViewStyle } from 'react-native';
import {
  IOS_DISABLED_OPACITY,
  IOS_PRESSED_OPACITY,
  iosFont,
  iosFontFamily,
  useDesign,
  useIOSColors,
  useThemeColorsSelector,
  useThemeFontSelector,
} from '../../libraries';
import { generateElementStyles } from '../../utils';
import { CONNECTOR_GAP, CONNECTOR_THICKNESS, MARKER_SIZE, styles } from './StepProgress.styles';
import { StepProgressProps, StepProgressStep, StepProgressStepState } from './StepProgress.types';

const MATERIAL_DISABLED_OPACITY = 0.38;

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
    const markerSize = isIOS ? MARKER_SIZE.ios : MARKER_SIZE.material;
    const thickness = isIOS ? CONNECTOR_THICKNESS.ios : CONNECTOR_THICKNESS.material;
    const current = Number.isFinite(activeStep) ? activeStep : 0;

    const accentColor = color ?? (isIOS ? iosColors.blue : themeColors.primary[500]);
    const failureColor = errorColor ?? (isIOS ? iosColors.red : themeColors.red[500]);
    const pendingMarkerColor = isIOS ? iosColors.fill : themeColors.gray[400];
    const connectorColor = isIOS ? iosColors.separator : themeColors.gray[300];
    const labelSize = isIOS ? iosFont.subhead : themeFont['text-sm'];
    const descriptionSize = isIOS ? iosFont.caption1 : themeFont['text-xs'];
    const fontFamily = isIOS ? iosFontFamily : undefined;

    const getState = (step: StepProgressStep, index: number): StepProgressStepState => {
      if (step.error) {
        return 'error';
      }
      if (completed || step.completed || index < current) {
        return 'completed';
      }
      return index === current ? 'active' : 'pending';
    };

    const renderMarker = (step: StepProgressStep, index: number, state: StepProgressStepState) => {
      const backgroundColor: ColorValue =
        state === 'error' ? failureColor : state === 'pending' ? pendingMarkerColor : accentColor;
      const textStyle: TextStyle = {
        fontSize: markerSize * 0.5,
        fontFamily,
        ...(isIOS && state === 'pending' && { color: iosColors.secondaryLabel }),
      };
      const icon = typeof step.icon === 'function' ? step.icon(state) : step.icon;
      let content: React.ReactNode;

      if (state === 'completed') {
        content = (
          <View
            testID={`${testID}-check-${index}`}
            style={[styles.check, { width: markerSize * 0.28, height: markerSize * 0.5, marginTop: -markerSize * 0.08 }]}
          />
        );
      } else if (state === 'error') {
        content = <Text style={[styles.markerText, textStyle]}>!</Text>;
      } else if (icon !== undefined && icon !== null) {
        content = icon;
      } else {
        content = <Text style={[styles.markerText, textStyle]}>{index + 1}</Text>;
      }

      return (
        <View
          testID={`${testID}-marker-${index}`}
          style={[styles.marker, { width: markerSize, height: markerSize, borderRadius: markerSize / 2, backgroundColor }]}>
          {content}
        </View>
      );
    };

    const renderTexts = (step: StepProgressStep, index: number, state: StepProgressStepState) => {
      const isMuted = state === 'pending';
      const labelStyle: TextStyle = {
        fontSize: labelSize,
        fontFamily,
        fontWeight: state === 'active' ? '600' : '500',
        color:
          state === 'error'
            ? failureColor
            : isIOS
            ? isMuted
              ? iosColors.secondaryLabel
              : iosColors.label
            : themeColors.gray[isMuted ? 600 : 900],
        ...(isVertical && { lineHeight: markerSize }),
      };
      const descriptionStyle: TextStyle = {
        fontSize: descriptionSize,
        fontFamily,
        color: isIOS ? iosColors.secondaryLabel : themeColors.gray[600],
      };

      return (
        <>
          <Text testID={`${testID}-label-${index}`} style={[labelStyle, !isVertical && styles.horizontalLabel]}>
            {step.label}
          </Text>
          {!!step.description && (
            <Text
              testID={`${testID}-description-${index}`}
              style={[descriptionStyle, !isVertical && styles.horizontalDescription]}>
              {step.description}
            </Text>
          )}
        </>
      );
    };

    const renderStep = (step: StepProgressStep, index: number) => {
      const state = getState(step, index);
      const isLast = index === steps.length - 1;
      const isConnectorFilled = state === 'completed';
      const isPressable = !!onStepPress && !step.disabled;
      const stateText = state === 'active' ? 'current' : state;
      const connectorStyle: ViewStyle = {
        backgroundColor: isConnectorFilled ? accentColor : connectorColor,
        ...(isVertical
          ? { width: thickness }
          : {
              top: markerSize / 2 - thickness / 2,
              height: thickness,
              marginLeft: markerSize / 2 + CONNECTOR_GAP,
              marginRight: markerSize / 2 + CONNECTOR_GAP,
            }),
      };
      const connector = !isLast && (
        <View
          testID={`${testID}-connector-${index}`}
          pointerEvents="none"
          style={[isVertical ? styles.verticalConnector : styles.horizontalConnector, connectorStyle]}
        />
      );

      const body = isVertical ? (
        <>
          <View style={styles.verticalRail}>
            {renderMarker(step, index, state)}
            {connector}
          </View>
          <View style={[styles.verticalContent, !isLast && styles.verticalContentSpaced]}>{renderTexts(step, index, state)}</View>
        </>
      ) : (
        <>
          {connector}
          {renderMarker(step, index, state)}
          {renderTexts(step, index, state)}
        </>
      );

      const stepProps = {
        testID: `${testID}-step-${index}`,
        accessible: true,
        accessibilityRole: isPressable ? ('button' as const) : undefined,
        accessibilityLabel: `${step.label}${step.description ? `, ${step.description}` : ''}, step ${index + 1} of ${
          steps.length
        }, ${stateText}`,
        accessibilityState: { selected: state === 'active', disabled: !!step.disabled },
      };
      const stepStyle: ViewStyle[] = [
        isVertical ? styles.verticalStep : styles.horizontalStep,
        step.disabled ? { opacity: isIOS ? IOS_DISABLED_OPACITY : MATERIAL_DISABLED_OPACITY } : {},
      ];

      if (!isPressable) {
        return (
          <View key={index} {...stepProps} style={stepStyle}>
            {body}
          </View>
        );
      }

      return (
        <Pressable
          key={index}
          {...stepProps}
          onPress={() => onStepPress(index, step)}
          android_ripple={isIOS ? undefined : { color: 'rgba(0,0,0,0.12)' }}
          style={({ pressed }) => [...stepStyle, isIOS && pressed && { opacity: IOS_PRESSED_OPACITY }]}>
          {body}
        </Pressable>
      );
    };

    return (
      <View
        {...props}
        ref={ref}
        testID={testID}
        accessibilityValue={{ min: 1, max: steps.length, now: Math.min(Math.max(current + 1, 1), Math.max(steps.length, 1)) }}
        style={[!isVertical && styles.horizontalContainer, style, sx && generateElementStyles(sx)]}>
        {steps.map(renderStep)}
      </View>
    );
  },
);

StepProgress.displayName = 'StepProgress';
