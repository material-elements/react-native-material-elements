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
