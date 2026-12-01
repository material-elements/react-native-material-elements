import React, { useCallback } from 'react';
import { ActionSheetOption } from './ActionSheet.types';
import { ActionSheetRow, ActionSheetRowProps } from './ActionSheetRow';

interface ActionSheetOptionRowProps
  extends Pick<ActionSheetRowProps, 'design' | 'colors' | 'iosColors' | 'testID' | 'separator'> {
  option: ActionSheetOption;
  onSelect: (option: ActionSheetOption) => void;
}

export const ActionSheetOptionRow = React.memo<ActionSheetOptionRowProps>(({ option, onSelect, ...rest }) => {
  const onPress = useCallback(() => onSelect(option), [onSelect, option]);

  return (
    <ActionSheetRow
      label={option.label}
      icon={option.icon}
      destructive={option.destructive}
      disabled={option.disabled}
      onPress={onPress}
      {...rest}
    />
  );
});

ActionSheetOptionRow.displayName = 'ActionSheetOptionRow';
