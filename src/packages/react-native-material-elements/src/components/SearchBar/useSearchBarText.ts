import { useCallback, useState } from 'react';

type UseSearchBarTextArgs = {
  value?: string;
  defaultValue?: string;
  onChangeText?: (text: string) => void;
};

export const useSearchBarText = ({ value, defaultValue = '', onChangeText }: UseSearchBarTextArgs) => {
  const [internalText, setInternalText] = useState(defaultValue);
  const isControlled = value !== undefined;

  const updateText = useCallback(
    (next: string) => {
      if (!isControlled) {
        setInternalText(next);
      }
      onChangeText?.(next);
    },
    [isControlled, onChangeText],
  );

  return { text: value ?? internalText, updateText };
};
