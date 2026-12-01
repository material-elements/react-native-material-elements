import { useCallback } from 'react';
import { AutocompleteInputChangeReason, AutocompleteProps } from './Autocomplete.types';
import { getListState, getVisibleOptions, hasValue, ResolvedAutocompleteProps } from './Autocomplete.utils';
import { useAutocompleteInput } from './useAutocompleteInput';
import { useAutocompleteOpen } from './useAutocompleteOpen';
import { useAutocompleteSelection } from './useAutocompleteSelection';

export type UseAutocompleteOptions<T> = Pick<
  ResolvedAutocompleteProps<T>,
  | 'options'
  | 'value'
  | 'defaultValue'
  | 'inputValue'
  | 'defaultInputValue'
  | 'onInputChange'
  | 'onSelect'
  | 'onChange'
  | 'onSubmit'
  | 'getOptionLabel'
  | 'filterOptions'
  | 'freeSolo'
  | 'loading'
  | 'maxOptions'
  | 'disabled'
  | 'openOnFocus'
  | 'onFocus'
  | 'onBlur'
  | 'onSubmitEditing'
>;

export const useAutocomplete = <T>({
  options,
  value,
  defaultValue,
  inputValue,
  defaultInputValue,
  onInputChange,
  onSelect,
  onChange,
  onSubmit,
  getOptionLabel,
  filterOptions,
  freeSolo,
  loading,
  maxOptions,
  disabled,
  openOnFocus,
  onFocus,
  onBlur,
  onSubmitEditing,
}: UseAutocompleteOptions<T>) => {
  const { selected, selectedLabel, setSelected } = useAutocompleteSelection({ value, defaultValue, getOptionLabel });
  const { text, updateText } = useAutocompleteInput({ inputValue, defaultInputValue, selected, selectedLabel, onInputChange });
  const { open, setOpen, clearCloseTimer, handleFocus, handleBlur } = useAutocompleteOpen({ openOnFocus, onFocus, onBlur });

  const visibleOptions = getVisibleOptions({
    options,
    filterOptions,
    getOptionLabel,
    text,
    isSelectedText: hasValue(selected) && text === selectedLabel,
    maxOptions,
  });
  const { showNoOptions, showList } = getListState({ open, disabled, loading, freeSolo, optionCount: visibleOptions.length });

  const handleChangeText = (next: string, reason: AutocompleteInputChangeReason = 'input') => {
    updateText(next, reason);
    if (next === '' && hasValue(selected)) {
      setSelected(null);
      onChange?.(null);
    }
    setOpen(true);
  };

  const handleSelect = useCallback(
    (option: T, index: number) => {
      clearCloseTimer();
      setSelected(option);
      updateText(getOptionLabel(option), 'select');
      setOpen(false);
      onSelect?.(option, index);
      onChange?.(option);
    },
    [clearCloseTimer, setSelected, updateText, getOptionLabel, setOpen, onSelect, onChange],
  );

  const handleClear = () => handleChangeText('', 'clear');

  const handleSubmit: NonNullable<AutocompleteProps<T>['onSubmitEditing']> = event => {
    setOpen(false);
    onSubmit?.(text);
    onSubmitEditing?.(event);
  };

  return {
    text,
    selected,
    visibleOptions,
    showNoOptions,
    showList,
    handleChangeText,
    handleSelect,
    handleClear,
    handleFocus,
    handleBlur,
    handleSubmit,
  };
};
