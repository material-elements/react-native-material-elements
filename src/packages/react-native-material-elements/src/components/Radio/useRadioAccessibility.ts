import { AccessibilityProps } from 'react-native';
import { RadioProps } from './Radio.types';

type UseRadioAccessibilityParams = Pick<RadioProps, 'label' | 'description' | 'isActive' | 'disabled'> &
  Pick<AccessibilityProps, 'accessibilityLabel' | 'accessibilityState'>;

export const useRadioAccessibility = ({
  label,
  description,
  isActive,
  disabled,
  accessibilityLabel,
  accessibilityState,
}: UseRadioAccessibilityParams): AccessibilityProps => ({
  accessibilityRole: 'radio',
  accessibilityLabel: accessibilityLabel ?? (label || description || undefined),
  accessibilityState: { checked: !!isActive, selected: !!isActive, disabled: !!disabled, ...accessibilityState },
});
