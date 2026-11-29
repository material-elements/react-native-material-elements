import { Insets } from 'react-native';

export const MIN_TOUCH_TARGET_SIZE = 44;

/**
 * Returns symmetric `hitSlop` insets that grow an element of the given size to the 44x44 minimum touch target.
 * Returns `undefined` when the element is already large enough (or the size is unknown).
 */
export const getMinTouchTargetHitSlop = (width?: number, height?: number): Insets | undefined => {
  if (!width || !height) {
    return undefined;
  }

  const horizontal = Math.max(0, Math.ceil((MIN_TOUCH_TARGET_SIZE - width) / 2));
  const vertical = Math.max(0, Math.ceil((MIN_TOUCH_TARGET_SIZE - height) / 2));

  if (!horizontal && !vertical) {
    return undefined;
  }

  return { top: vertical, bottom: vertical, left: horizontal, right: horizontal };
};
