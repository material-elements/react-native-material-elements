import { useCallback, useEffect, useRef, useState } from 'react';
import { AutocompleteProps } from './Autocomplete.types';

// The input blurs before the press of an option is delivered, so closing the list is slightly delayed.
const BLUR_CLOSE_DELAY = 150;

type FocusHandler = NonNullable<AutocompleteProps['onFocus']>;
type BlurHandler = NonNullable<AutocompleteProps['onBlur']>;

interface UseAutocompleteOpenOptions {
  openOnFocus: boolean;
  onFocus?: FocusHandler;
  onBlur?: BlurHandler;
}

export const useAutocompleteOpen = ({ openOnFocus, onFocus, onBlur }: UseAutocompleteOpenOptions) => {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>();

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = undefined;
    }
  }, []);

  useEffect(() => clearCloseTimer, [clearCloseTimer]);

  const handleFocus: FocusHandler = event => {
    clearCloseTimer();
    if (openOnFocus) {
      setOpen(true);
    }
    onFocus?.(event);
  };

  const handleBlur: BlurHandler = event => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpen(false), BLUR_CLOSE_DELAY);
    onBlur?.(event);
  };

  return { open, setOpen, clearCloseTimer, handleFocus, handleBlur };
};
