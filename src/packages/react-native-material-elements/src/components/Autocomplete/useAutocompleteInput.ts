import { useCallback, useEffect, useRef, useState } from 'react';
import { AutocompleteInputChangeReason } from './Autocomplete.types';
import { hasValue } from './Autocomplete.utils';

interface UseAutocompleteInputOptions<T> {
  inputValue?: string;
  defaultInputValue?: string;
  selected: T | null;
  selectedLabel: string;
  onInputChange?: (text: string, reason: AutocompleteInputChangeReason) => void;
}

export const useAutocompleteInput = <T>({
  inputValue,
  defaultInputValue,
  selected,
  selectedLabel,
  onInputChange,
}: UseAutocompleteInputOptions<T>) => {
  const isControlled = inputValue !== undefined;
  const [internalInput, setInternalInput] = useState(defaultInputValue ?? selectedLabel);
  const previousLabel = useRef(selectedLabel);
  const text = inputValue !== undefined ? inputValue : internalInput;

  const updateText = useCallback(
    (next: string, reason: AutocompleteInputChangeReason) => {
      if (!isControlled) {
        setInternalInput(next);
      }
      onInputChange?.(next, reason);
    },
    [isControlled, onInputChange],
  );

  // A new selected option from the outside updates the text to its label.
  useEffect(() => {
    if (previousLabel.current === selectedLabel) {
      return;
    }
    previousLabel.current = selectedLabel;
    if (hasValue(selected) && selectedLabel !== text) {
      updateText(selectedLabel, 'reset');
    }
  }, [selected, selectedLabel, text, updateText]);

  return { text, updateText };
};
