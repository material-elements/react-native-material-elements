import React from 'react';
import { ColorValue, StyleProp, StyleSheet, TextInputProps, TextStyle, View, ViewStyle } from 'react-native';
import { ThemedIconProp, useThemedProps } from '../../hooks';
import {
  Design,
  iosRadius,
  useDesign,
  useIOSColors,
  useThemeColorsSelector,
  useThemeIconInputConfigSelector,
} from '../../libraries';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { applyDefaults } from '../../utils/applyDefaults';
import { Box } from '../Box';
import { BoxProps } from '../types';
import { Text } from '../Typography';
import { BaseInput } from './BaseInput';
import { getIconInputStyles } from './IconInput.style';

export interface IconInputProps extends TextInputProps, Pick<BoxProps, 'sx'> {
  /**
   * Props to be applied to the wrapper around the TextInput component.
   */
  inputWrapperStyles?: ViewStyle;
  /**
   * A React node to be displayed at the end of the input field.
   * This is typically used for icons or other interactive elements.
   */
  endAdornment?: ThemedIconProp;
  /**
   * Props to be applied to the container of the end adornment.
   */
  endAdornmentContainerStyles?: ViewStyle;
  /**
   * A React node to be displayed at the start of the input field.
   * This is typically used for icons or other interactive elements.
   */
  startAdornment?: ThemedIconProp;
  /**
   * Props to be applied to the container of the start adornment.
   */
  startAdornmentContainerStyles?: ViewStyle;
  /**
   * Show the top label of the input
   */
  label?: string;
  /**
   * Label container styles
   */
  labelContainerStyles?: ViewStyle;
  /**
   * Label styles
   */
  labelStyles?: TextStyle;
  /**
   * Hight of the input component
   */
  inputHeight?: 'small' | 'medium' | 'large';
  /**
   * Visual language of the input. `ios` renders a rounded gray-filled field with a footnote label on every platform.
   * Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}

export interface GetIconInputStyles extends Pick<IconInputProps, 'inputHeight' | 'design'> {}

type IconInputLabelProps = Pick<IconInputProps, 'label' | 'labelContainerStyles' | 'labelStyles'> & {
  design: Design;
  color?: ColorValue;
};

const IconInputLabel = ({ label, labelContainerStyles, labelStyles, design, color }: IconInputLabelProps) =>
  label ? (
    <View style={[styles.labelContainer, labelContainerStyles]}>
      <Text variation="h5" design={design} color={color} style={labelStyles}>
        {label}
      </Text>
    </View>
  ) : null;

type IconInputAdornmentProps = {
  children: React.ReactNode;
  style: StyleProp<ViewStyle>;
  testID: string;
};

const IconInputAdornment = ({ children, style, testID }: IconInputAdornmentProps) =>
  children ? (
    <Box style={style} testID={testID}>
      {children}
    </Box>
  ) : null;

export const IconInput: React.FC<IconInputProps> = React.forwardRef<View, IconInputProps>((iconInputProps, ref) => {
  const {
    sx,
    inputWrapperStyles,
    endAdornment,
    endAdornmentContainerStyles,
    startAdornment,
    startAdornmentContainerStyles,
    style,
    labelContainerStyles,
    label,
    labelStyles,
    inputHeight,
    testID,
    design,
    ...props
  } = applyDefaults(iconInputProps, { inputHeight: 'medium' } as const);
  const resolvedDesign = useDesign(design);
  const isIOS = resolvedDesign === 'ios';
  const iosColors = useIOSColors();
  const themeColors = useThemeColorsSelector();
  const iconInputThemeConfig = useThemeIconInputConfigSelector();

  const { startAdornment: startThemedAdornment, endAdornment: endThemedAdornment } = useThemedProps({
    startAdornment,
    endAdornment,
  });

  const wrapperSx: BaseStyles = { ...(!isIOS && { bg: themeColors.blueGrey[50] }), ...sx };
  const wrapperStyle = [
    styles.inputContainer,
    ...(isIOS ? [styles.iosInputContainer, { backgroundColor: iosColors.tertiaryFill }] : []),
    iconInputThemeConfig?.inputWrapperStyles,
    inputWrapperStyles,
  ];
  const inputStyle = [
    styles.baseButtonStyles,
    !isIOS && { color: themeColors.white[900] },
    getIconInputStyles({ inputHeight, design: resolvedDesign }),
    style,
  ];

  return (
    <View>
      <IconInputLabel
        label={label}
        labelContainerStyles={labelContainerStyles}
        labelStyles={labelStyles}
        design={resolvedDesign}
        color={isIOS ? iosColors.secondaryLabel : undefined}
      />
      <Box sx={wrapperSx} style={wrapperStyle} ref={ref} testID={`${testID}-wrapper`}>
        <IconInputAdornment
          style={[
            styles.startAdornmentContainer,
            iconInputThemeConfig?.startAdornmentContainerStyles,
            startAdornmentContainerStyles,
          ]}
          testID={`${testID}-start-adornment-container`}>
          {startThemedAdornment}
        </IconInputAdornment>
        <BaseInput
          style={inputStyle}
          design={resolvedDesign}
          placeholderTextColor={isIOS ? iosColors.placeholder : themeColors.gray[600]}
          testID={testID}
          accessibilityLabel={label ?? props.placeholder}
          {...props}
        />
        <IconInputAdornment
          style={[styles.endAdornmentContainer, iconInputThemeConfig?.endAdornmentContainerStyles, endAdornmentContainerStyles]}
          testID={`${testID}-end-adornment-container`}>
          {endThemedAdornment}
        </IconInputAdornment>
      </Box>
    </View>
  );
});

const styles = StyleSheet.create({
  labelContainer: {
    marginBottom: 3,
  },
  inputContainer: {
    width: '100%',
    paddingHorizontal: 10,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  iosInputContainer: {
    borderRadius: iosRadius.md,
    paddingHorizontal: 12,
  },
  startAdornmentContainer: {
    marginEnd: 8,
  },
  endAdornmentContainer: {
    marginStart: 8,
  },
  baseButtonStyles: {
    flex: 1,
  },
});

IconInput.displayName = 'IconInput';
