import { useState } from 'react';
import { SliderValue } from './Slider.types';
import { normalizeValue } from './Slider.utils';

type UseSliderValueArgs = {
  value?: SliderValue;
  defaultValue?: SliderValue;
  min: number;
  max: number;
  step: number;
};

export const useSliderValue = ({ value, defaultValue, min, max, step }: UseSliderValueArgs) => {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<SliderValue | undefined>(defaultValue);
  const values = normalizeValue(isControlled ? value : internalValue, min, max, step);

  return { values, isControlled, setInternalValue };
};
