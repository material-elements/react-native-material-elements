import { DeviceEventEmitter } from 'react-native';
import { HIDE_TOAST_MESSAGE, SHOW_TOAST_MESSAGE } from './constants';
import { ToastOptions, ToastType } from './Toast.types';

type TypedToastOptions = Omit<ToastOptions, 'message' | 'type'>;

const showTyped = (type: ToastType) => (message: string, options?: TypedToastOptions) => {
  const config: ToastOptions = { ...options, message, type };
  DeviceEventEmitter.emit(SHOW_TOAST_MESSAGE, config);
};

/** Imperative API, a `Toast` has to be mounted once near the root of the app. */
export const toast = {
  show: (options: ToastOptions) => {
    DeviceEventEmitter.emit(SHOW_TOAST_MESSAGE, options);
  },
  hide: () => {
    DeviceEventEmitter.emit(HIDE_TOAST_MESSAGE);
  },
  info: showTyped('info'),
  success: showTyped('success'),
  warning: showTyped('warning'),
  error: showTyped('error'),
};
