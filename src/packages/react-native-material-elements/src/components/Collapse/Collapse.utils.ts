import { Easing } from 'react-native';

export const IOS_COLLAPSE_DURATION = 250;
export const MATERIAL_COLLAPSE_DURATION = 300;

const iosEasing = Easing.bezier(0.42, 0, 0.58, 1);
const emphasizedDecelerate = Easing.bezier(0.05, 0.7, 0.1, 1);
const emphasizedAccelerate = Easing.bezier(0.3, 0, 0.8, 0.15);

export const isValidNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= 0;

export const getCollapseEasing = (isIOS: boolean, expanded: boolean) => {
  if (isIOS) {
    return iosEasing;
  }
  return expanded ? emphasizedDecelerate : emphasizedAccelerate;
};

export const getDefaultDuration = (isIOS: boolean) => (isIOS ? IOS_COLLAPSE_DURATION : MATERIAL_COLLAPSE_DURATION);

export const resolveNumber = (value: unknown, fallback: number) => (isValidNumber(value) ? value : fallback);

export const resolveExpanded = (open?: boolean, isOpen?: boolean) => open ?? isOpen ?? false;
