import { DeviceEventEmitter } from 'react-native';
import { act, cleanup, fireEvent } from '@testing-library/react-native';
import SnackbarScreen from '../screens/Snackbar';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) => {
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });
  act(() => {
    jest.advanceTimersByTime(100);
  });
};

const settle = () =>
  act(() => {
    jest.advanceTimersByTime(5000);
  });

describe.each(designs)('Snackbar gallery screen (%s design)', design => {
  beforeEach(() => {
    jest.useFakeTimers();
    // jest.setup mocks the emitter, the snackbar helper needs the real one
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

  it('shows a snackbar that hides itself', () => {
    const { getByTestId, queryByTestId, getByText } = renderScreen(SnackbarScreen, { design });

    expect(queryByTestId('snackbar')).toBeNull();
    press(getByTestId('snackbar-show-success'));

    expect(getByTestId('snackbar')).toBeTruthy();
    expect(getByText('Changes saved')).toBeTruthy();
    expect(getByTestId('snackbar-shown').props.children).toBe('1');
    expect(getByTestId('snackbar-last-shown').props.children).toBe('success');

    settle();
    expect(queryByTestId('snackbar')).toBeNull();
  });

  it('presses the action, which hides the snackbar', () => {
    const { getByTestId, queryByTestId } = renderScreen(SnackbarScreen, { design });

    press(getByTestId('snackbar-show-action'));
    settle();
    expect(getByTestId('snackbar')).toBeTruthy();

    press(getByTestId('snackbar-action'));
    expect(getByTestId('snackbar-action-count').props.children).toBe('1');
    expect(getByTestId('snackbar-last-action').props.children).toBe('undo');

    settle();
    expect(queryByTestId('snackbar')).toBeNull();
  });

  it('keeps a persistent snackbar until it is hidden and switches the position', () => {
    const { getByTestId, queryByTestId } = renderScreen(SnackbarScreen, { design });

    expect(getByTestId('snackbar-position').props.children).toBe('bottom');
    press(getByTestId('snackbar-position-top'));
    expect(getByTestId('snackbar-position').props.children).toBe('top');

    press(getByTestId('snackbar-show-persistent'));
    settle();
    expect(getByTestId('snackbar')).toBeTruthy();

    press(getByTestId('snackbar-hide'));
    settle();
    expect(queryByTestId('snackbar')).toBeNull();
  });
});
