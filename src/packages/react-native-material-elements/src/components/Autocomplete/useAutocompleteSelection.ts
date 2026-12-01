import { useCallback, useState } from 'react';
import { hasValue } from './Autocomplete.utils';

interface UseAutocompleteSelectionOptions<T> {
  value?: T | null;
  defaultValue?: T | null;
  getOptionLabel: (option: T) => string;
}

export const useAutocompleteSelection = <T>({ value, defaultValue, getOptionLabel }: UseAutocompleteSelectionOptions<T>) => {
  const isControlled = value !== undefined;
  const [internalSelected, setInternalSelected] = useState<T | null>(defaultValue ?? null);
  const selected = value !== undefined ? value : internalSelected;
  const selectedLabel = hasValue(selected) ? getOptionLabel(selected) : '';

  const setSelected = useCallback(
    (option: T | null) => {
      if (!isControlled) {
        setInternalSelected(option);
      }
    },
    [isControlled],
  );

  return { selected, selectedLabel, setSelected };
};
