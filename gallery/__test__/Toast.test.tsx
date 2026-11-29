import React from 'react';
import { DeviceEventEmitter } from 'react-native';
import { act, cleanup, fireEvent } from '@testing-library/react-native';
import { Toast } from '../../src/packages/react-native-material-elements';
import ToastScreen from '../screens/Toast';
import { designs, renderScreen } from './renderScreen';

// The root of the gallery mounts the Toast host, jest.setup mocks the emitter so it is restored here.
const ToastScreenWithHost = () => (
  <>
    <ToastScreen />
    <Toast />
  </>
);

const press = (element: Parameters<typeof fireEvent.press>[0]) => {
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });
  act(() => {
    jest.advanceTimersByTime(100);
  });
};

describe.each(designs)('Toast gallery screen (%s design)', design => {
  beforeEach(() => {
    jest.useFakeTimers();
    const emitterPrototype = Object.getPrototypeOf(DeviceEventEmitter);
    (DeviceEventEmitter.emit as jest.Mock).mockImplementation((event: string, ...args: unknown[]) =>
      emitterPrototype.emit.call(DeviceEventEmitter, event, ...args),
    );
  });

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('shows a toast and hides it after its duration', () => {
    const { getByTestId, queryByTestId, getByText } = renderScreen(ToastScreenWithHost, { design });

    expect(queryByTestId('toast')).toBeNull();
    press(getByTestId('toast-show-success'));

    expect(getByText('Saved to your library')).toBeTruthy();
    expect(getByTestId('toast-shown').props.children).toBe('1');
    expect(getByTestId('toast-last-shown').props.children).toBe('success');
    expect(getByTestId('toast-hidden').props.children).toBe('0');

    act(() => {
      jest.advanceTimersByTime(4000);
    });
    expect(getByTestId('toast-hidden').props.children).toBe('1');
    expect(getByTestId('toast-last-hidden').props.children).toBe('success');
    expect(queryByTestId('toast')).toBeNull();
  });

  it('replaces the toast that is visible and keeps a persistent one until it is hidden', () => {
    const { getByTestId } = renderScreen(ToastScreenWithHost, { design });

    press(getByTestId('toast-show-persistent'));
    act(() => {
      jest.advanceTimersByTime(10000);
    });
    expect(getByTestId('toast-hidden').props.children).toBe('0');

    press(getByTestId('toast-show-error'));
    expect(getByTestId('toast-last-hidden').props.children).toBe('persistent');

    press(getByTestId('toast-show-persistent'));
    press(getByTestId('toast-hide'));
    expect(getByTestId('toast-hidden').props.children).toBe('3');
    expect(getByTestId('toast-last-hidden').props.children).toBe('persistent');
  });

  it('shows the title next to the message', () => {
    const { getByTestId } = renderScreen(ToastScreenWithHost, { design });

    press(getByTestId('toast-show-title'));
    expect(getByTestId('toast-title').props.children).toBe('Message sent');
    expect(getByTestId('toast-message').props.children).toBe('Delivered to 3 people');
  });
});
