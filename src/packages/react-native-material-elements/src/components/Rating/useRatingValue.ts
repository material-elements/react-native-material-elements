import { useCallback, useState } from 'react';
import { AccessibilityActionEvent } from 'react-native';
import { normalizeRating } from './Rating.utils';

type UseRatingValueArgs = {
  value?: number;
  defaultValue?: number;
  count: number;
  step: number;
  allowClear?: boolean;
  onChange?: (value: number) => void;
};

export const useRatingValue = ({ value, defaultValue = 0, count, step, allowClear = false, onChange }: UseRatingValueArgs) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const rating = normalizeRating(value ?? internalValue, count, step);
  const isControlled = value !== undefined;

  const select = useCallback(
    (next: number) => {
      const resolved = allowClear && next === rating ? 0 : next;
      if (resolved === rating) {
        return;
      }
      if (!isControlled) {
        setInternalValue(resolved);
      }
      onChange?.(resolved);
    },
    [allowClear, rating, isControlled, onChange],
  );

  const handleAccessibilityAction = useCallback(
    (event: AccessibilityActionEvent) => {
      const { actionName } = event.nativeEvent;
      if (actionName === 'increment') {
        select(Math.min(rating + step, count));
      } else if (actionName === 'decrement') {
        select(Math.max(rating - step, 0));
      }
    },
    [select, rating, step, count],
  );

  return { rating, select, handleAccessibilityAction };
};
