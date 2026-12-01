import { IOS_PRESSED_OPACITY } from '../../libraries';

export const getPressedStyle = (isIOS: boolean, pressed: boolean) => isIOS && pressed && { opacity: IOS_PRESSED_OPACITY };
