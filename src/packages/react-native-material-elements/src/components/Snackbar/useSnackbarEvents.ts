import { useEffect } from 'react';
import { DeviceEventEmitter } from 'react-native';
import { HIDE_SNACK_BAR_MESSAGE, SHOW_SNACK_BAR_MESSAGE } from './constants';
import { SnackbarProperties } from './Snackbar.types';

export const useSnackbarEvents = (onShow: (config: SnackbarProperties) => void, onHide: () => void) => {
  useEffect(() => {
    DeviceEventEmitter.addListener(SHOW_SNACK_BAR_MESSAGE, onShow);
    DeviceEventEmitter.addListener(HIDE_SNACK_BAR_MESSAGE, onHide);

    return () => {
      DeviceEventEmitter.removeAllListeners(SHOW_SNACK_BAR_MESSAGE);
      DeviceEventEmitter.removeAllListeners(HIDE_SNACK_BAR_MESSAGE);
    };
  }, [onShow, onHide]);
};
