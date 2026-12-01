import { ColorValue, StyleProp, TextStyle, ViewStyle } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { useThemeTextFieldConfigSelector } from '../../libraries';
import { TextFieldProps } from './Input.types';

type ThemeConfig = ReturnType<typeof useThemeTextFieldConfigSelector>;

type ConfigArgs = Required<Pick<TextFieldProps, 'animatedDuration' | 'hideLabel' | 'ignoreOpacityOnNonEditable'>> &
  Pick<
    TextFieldProps,
    | 'variant'
    | 'height'
    | 'activeColor'
    | 'errorColor'
    | 'style'
    | 'inputStyles'
    | 'square'
    | 'animatedDuration'
    | 'overrideRootAnimationDuration'
    | 'overrideRootHideLabel'
    | 'overrideRootIgnoreOpacity'
  >;

const firstTruthy = <T>(...values: (T | undefined)[]) => values.find(Boolean);

const resolveOverridable = <T>(override: boolean | undefined, own: T, themed: T | undefined): T =>
  override ? own : themed ?? own;

const resolveColors = (theme: ThemeConfig, isOutlined: boolean, { activeColor, errorColor }: ConfigArgs) => {
  const variantConfig = isOutlined ? theme?.outlined : theme?.filled;

  return {
    activeColor: firstTruthy<ColorValue>(activeColor, theme?.activeColor, variantConfig?.activeColor),
    errorColor: firstTruthy<ColorValue>(errorColor, theme?.errorColor, variantConfig?.errorColor),
  };
};

const resolveStyles = (theme: ThemeConfig, isOutlined: boolean, { style, inputStyles }: ConfigArgs) => {
  const variantConfig = isOutlined ? theme?.outlined : theme?.filled;

  return {
    outlineStyle: [theme?.style, variantConfig?.style, style].filter(Boolean) as StyleProp<ViewStyle>,
    inputStyle: [theme?.inputStyles, variantConfig?.inputStyles, inputStyles].filter(Boolean) as StyleProp<TextStyle>,
  };
};

const resolveBehavior = (theme: ThemeConfig, isOutlined: boolean, args: ConfigArgs, reducedMotion: boolean) => {
  const variantConfig = isOutlined ? theme?.outlined : theme?.filled;

  return {
    height: firstTruthy(args.height, variantConfig?.height) ?? theme?.height,
    square: args.square ?? theme?.square ?? false,
    animationDuration: reducedMotion
      ? 0
      : resolveOverridable(args.overrideRootAnimationDuration, args.animatedDuration, theme?.animatedDuration),
    hideLabel: resolveOverridable(args.overrideRootHideLabel, args.hideLabel, theme?.hideLabel),
    ignoreOpacityOnNonEditable: resolveOverridable(
      args.overrideRootIgnoreOpacity,
      args.ignoreOpacityOnNonEditable,
      theme?.ignoreOpacityOnNonEditable,
    ),
  };
};

export const useTextFieldConfig = (args: ConfigArgs) => {
  const theme = useThemeTextFieldConfigSelector();
  const reducedMotion = useReducedMotion();
  const isOutlined = args.variant === 'outlined';

  return {
    ...resolveColors(theme, isOutlined, args),
    ...resolveStyles(theme, isOutlined, args),
    ...resolveBehavior(theme, isOutlined, args, reducedMotion),
  };
};
