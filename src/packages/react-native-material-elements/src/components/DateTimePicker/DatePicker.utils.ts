import { Insets } from 'react-native';
import { IOS_DISABLED_OPACITY, IOS_PRESSED_OPACITY } from '../../libraries';

export type PickerView = 'day' | 'month' | 'year';

export const YEARS_PER_PAGE = 12;
export const WHEEL_YEAR_SPAN = 100;

/** Grows the small controls of the picker to the 44x44 minimum touch target */
export const NAV_ARROW_HIT_SLOP: Insets = { top: 2, bottom: 2, left: 2, right: 2 };
export const GRID_ITEM_HIT_SLOP: Insets = { top: 4, bottom: 4 };
export const MODAL_ACTION_HIT_SLOP: Insets = { top: 2, bottom: 2 };

export const startOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1);
export const firstChar = (text: string) => Array.from(text)[0] ?? '';
export const shortName = (text: string) => Array.from(text).slice(0, 3).join('');

export const getPressedStyle =
  (isIOS: boolean) =>
  ({ pressed }: { pressed: boolean }) =>
    pressed && { opacity: isIOS ? IOS_PRESSED_OPACITY : 0.6 };

export const getDisabledOpacity = (isIOS: boolean, material = 0.38) => (isIOS ? IOS_DISABLED_OPACITY : material);
