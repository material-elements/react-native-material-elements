export const CHECKBOX_SMALL_SIZE = 20;
export const CHECKBOX_MEDIUM_SIZE = 30;
export const CHECKBOX_IOS_SMALL_SIZE = 20;
export const CHECKBOX_IOS_MEDIUM_SIZE = 24;

export const getCheckBoxSize = (size: 'small' | 'medium' | undefined, isIOS: boolean) => {
  if (size === 'small') {
    return isIOS ? CHECKBOX_IOS_SMALL_SIZE : CHECKBOX_SMALL_SIZE;
  }
  return isIOS ? CHECKBOX_IOS_MEDIUM_SIZE : CHECKBOX_MEDIUM_SIZE;
};
