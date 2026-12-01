import React from 'react';
import { View } from 'react-native';
import { useDesign } from '../../libraries';
import { QuantityStepperIOS } from './QuantityStepperIOS';
import { QuantityStepperMaterial } from './QuantityStepperMaterial';
import { QuantityStepperProps } from './Stepper.types';
import { getValueAccessibilityProps, isDecrementDisabled, isIncrementDisabled } from './Stepper.utils';

export { DEFAULT_ROUND_RADIUS, DEFAULT_SQUARE_RADIUS } from './Stepper.utils';

export const QuantityStepper = React.forwardRef<View, QuantityStepperProps>(
  (
    {
      design,
      disabledIncrement,
      disabledDecrement,
      maxIncrement,
      minDecrement,
      allowInfiniteIncrement,
      allowInfiniteDecrement,
      ...props
    },
    ref,
  ) => {
    const isIOS = useDesign(design) === 'ios';
    const { value } = props;
    const StepperView = isIOS ? QuantityStepperIOS : QuantityStepperMaterial;

    return (
      <StepperView
        ref={ref}
        {...props}
        shouldDisableIncrement={isIncrementDisabled({ value, maxIncrement, disabledIncrement, allowInfiniteIncrement })}
        shouldDisableDecrement={isDecrementDisabled({ value, minDecrement, disabledDecrement, allowInfiniteDecrement })}
        valueAccessibilityProps={getValueAccessibilityProps({
          value,
          minDecrement,
          maxIncrement,
          allowInfiniteDecrement,
          allowInfiniteIncrement,
        })}
      />
    );
  },
);

QuantityStepper.displayName = 'QuantityStepper';
