import { ToggleButtonIcon, ToggleButtonItem, ToggleButtonValue } from './ToggleButtonGroup.types';

export const toList = (value: ToggleButtonValue | ToggleButtonValue[] | null | undefined): ToggleButtonValue[] => {
  if (value === null || value === undefined) {
    return [];
  }
  return Array.isArray(value) ? value : [value];
};

export const resolveIcon = (icon: ToggleButtonIcon | undefined, color: string, selected: boolean) =>
  typeof icon === 'function' ? icon({ color, selected }) : icon;

type NextValuesArgs = {
  selectedValues: ToggleButtonValue[];
  item: ToggleButtonItem;
  items: ToggleButtonItem[];
  multiple: boolean;
};

export const getNextValues = ({ selectedValues, item, items, multiple }: NextValuesArgs): ToggleButtonValue[] => {
  const isSelected = selectedValues.includes(item.value);
  if (!multiple) {
    return isSelected ? [] : [item.value];
  }
  const nextSet = new Set(selectedValues);
  if (isSelected) {
    nextSet.delete(item.value);
  } else {
    nextSet.add(item.value);
  }
  return items.map(current => current.value).filter(current => nextSet.has(current));
};
