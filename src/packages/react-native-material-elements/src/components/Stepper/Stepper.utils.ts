import { Insets, ViewStyle } from 'react-native';
import { Theme } from '../../libraries/themes/theme';
import { QuantityStepperProps } from './Stepper.types';

export const DEFAULT_ROUND_RADIUS = 100;
export const DEFAULT_SQUARE_RADIUS = 5;

type DecrementArgs = Pick<QuantityStepperProps, 'value' | 'minDecrement' | 'disabledDecrement' | 'allowInfiniteDecrement'>;

export const isDecrementDisabled = ({
  value,
  minDecrement = 0,
  disabledDecrement = false,
  allowInfiniteDecrement = false,
}: DecrementArgs) => disabledDecrement || (value <= minDecrement && !allowInfiniteDecrement);

type IncrementArgs = Pick<QuantityStepperProps, 'value' | 'maxIncrement' | 'disabledIncrement' | 'allowInfiniteIncrement'>;

export const isIncrementDisabled = ({
  value,
  maxIncrement = 10,
  disabledIncrement = false,
  allowInfiniteIncrement = false,
}: IncrementArgs) => disabledIncrement || (value >= maxIncrement && !allowInfiniteIncrement);

type ValueAccessibilityArgs = Pick<
  QuantityStepperProps,
  'value' | 'minDecrement' | 'maxIncrement' | 'allowInfiniteDecrement' | 'allowInfiniteIncrement'
>;

export const getValueAccessibilityProps = ({
  value,
  minDecrement = 0,
  maxIncrement = 10,
  allowInfiniteDecrement = false,
  allowInfiniteIncrement = false,
}: ValueAccessibilityArgs) => ({
  accessible: true,
  accessibilityRole: 'spinbutton' as const,
  accessibilityValue: {
    min: allowInfiniteDecrement ? undefined : minDecrement,
    max: allowInfiniteIncrement ? undefined : maxIncrement,
    now: value,
  },
});

export type ValueAccessibilityProps = ReturnType<typeof getValueAccessibilityProps>;

export const getButtonAccessibilityProps = (accessibilityLabel: string, disabled: boolean, hitSlop: Insets | undefined) => ({
  accessibilityRole: 'button' as const,
  accessibilityLabel,
  accessibilityState: { disabled },
  hitSlop,
});

type OptionStyleArgs = {
  themeColors: Theme;
  buttonType: QuantityStepperProps['buttonType'];
  disabled: boolean;
};

export const getStepperOptionStyle = ({ themeColors, buttonType, disabled }: OptionStyleArgs): ViewStyle => ({
  borderColor: themeColors.gray[800],
  opacity: disabled ? 0.4 : 1,
  borderRadius: buttonType === 'round' ? DEFAULT_ROUND_RADIUS : DEFAULT_SQUARE_RADIUS,
});

export interface QuantityStepperViewProps
  extends Omit<
    QuantityStepperProps,
    | 'design'
    | 'ref'
    | 'disabledIncrement'
    | 'disabledDecrement'
    | 'maxIncrement'
    | 'minDecrement'
    | 'allowInfiniteIncrement'
    | 'allowInfiniteDecrement'
  > {
  shouldDisableIncrement: boolean;
  shouldDisableDecrement: boolean;
  valueAccessibilityProps: ValueAccessibilityProps;
}
