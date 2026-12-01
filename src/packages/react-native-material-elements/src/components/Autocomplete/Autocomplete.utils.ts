import { DEFAULT_LIST_MAX_HEIGHT } from './Autocomplete.styles';
import { AutocompleteProps } from './Autocomplete.types';

export const defaultGetOptionLabel = <T>(option: T): string => {
  if (typeof option === 'string' || typeof option === 'number') {
    return String(option);
  }
  if (typeof option === 'object' && option !== null) {
    const { label } = option as { label?: unknown };
    if (typeof label === 'string' || typeof label === 'number') {
      return String(label);
    }
  }
  return '';
};

export const defaultFilterOptions = <T>(options: T[], inputValue: string, getLabel: (option: T) => string): T[] => {
  const query = inputValue.trim().toLowerCase();
  if (!query) {
    return options;
  }
  return options.filter(option => getLabel(option).toLowerCase().includes(query));
};

export const hasValue = <T>(value: T | null | undefined): value is T => value !== null && value !== undefined;

export const AUTOCOMPLETE_DEFAULTS = {
  getOptionLabel: defaultGetOptionLabel,
  freeSolo: false,
  loading: false,
  loadingText: 'Loading…',
  noOptionsText: 'No options',
  openOnFocus: true,
  clearable: true,
  clearAccessibilityLabel: 'Clear',
  maxOptions: 100,
  listMaxHeight: DEFAULT_LIST_MAX_HEIGHT,
  disabled: false,
  testID: 'autocomplete',
};

type DefaultedKeys = keyof typeof AUTOCOMPLETE_DEFAULTS;

export type ResolvedAutocompleteProps<T> = Omit<AutocompleteProps<T>, DefaultedKeys> &
  Required<Pick<AutocompleteProps<T>, DefaultedKeys>>;

export const resolveAutocompleteProps = <T>(props: AutocompleteProps<T>): ResolvedAutocompleteProps<T> => {
  const resolved: Record<string, unknown> = { ...props };
  Object.entries(AUTOCOMPLETE_DEFAULTS).forEach(([key, defaultValue]) => {
    resolved[key] ??= defaultValue;
  });
  return resolved as ResolvedAutocompleteProps<T>;
};

interface VisibleOptionsParams<T> {
  options: T[];
  filterOptions?: AutocompleteProps<T>['filterOptions'];
  getOptionLabel: (option: T) => string;
  text: string;
  isSelectedText: boolean;
  maxOptions: number;
}

export const getVisibleOptions = <T>({
  options,
  filterOptions,
  getOptionLabel,
  text,
  isSelectedText,
  maxOptions,
}: VisibleOptionsParams<T>): T[] => {
  const filterText = isSelectedText ? '' : text;
  const filtered = filterOptions
    ? filterOptions(options, { inputValue: filterText })
    : defaultFilterOptions(options, filterText, getOptionLabel);
  return filtered.slice(0, maxOptions);
};

export const getListState = ({
  open,
  disabled,
  loading,
  freeSolo,
  optionCount,
}: {
  open: boolean;
  disabled: boolean;
  loading: boolean;
  freeSolo: boolean;
  optionCount: number;
}) => {
  const showNoOptions = !loading && !freeSolo && optionCount === 0;
  const hasContent = loading || showNoOptions || optionCount > 0;
  return { showNoOptions, showList: open && !disabled && hasContent };
};

export const isOptionSelected = <T>(
  option: T,
  selected: T | null,
  getOptionLabel: (option: T) => string,
  isOptionEqualToValue?: (option: T, value: T) => boolean,
) => {
  if (!hasValue(selected)) {
    return false;
  }
  return isOptionEqualToValue
    ? isOptionEqualToValue(option, selected)
    : option === selected || getOptionLabel(option) === getOptionLabel(selected);
};
