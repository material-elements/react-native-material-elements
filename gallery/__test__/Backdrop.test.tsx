import { act, cleanup, fireEvent } from '@testing-library/react-native';
import BackdropScreen from '../screens/Backdrop';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) => {
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });
  act(() => {
    jest.advanceTimersByTime(100);
  });
};

describe.each(designs)('Backdrop gallery screen (%s design)', design => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('shows the loader and closes with a press on the dimmed area', () => {
    const { getByTestId, queryByTestId } = renderScreen(BackdropScreen, { design });

    expect(queryByTestId('backdrop-default-indicator')).toBeNull();
    press(getByTestId('backdrop-open-default'));
    expect(getByTestId('backdrop-open-state').props.children).toBe('default');
    expect(getByTestId('backdrop-default-indicator')).toBeTruthy();

    fireEvent.press(getByTestId('backdrop-default-root'));
    expect(getByTestId('backdrop-open-state').props.children).toBe('none');
    expect(getByTestId('backdrop-last-close').props.children).toBe('default');
    expect(queryByTestId('backdrop-default-indicator')).toBeNull();
  });

  it('closes the timed backdrop after its duration', () => {
    const { getByTestId } = renderScreen(BackdropScreen, { design });

    press(getByTestId('backdrop-open-timed'));
    expect(getByTestId('backdrop-open-state').props.children).toBe('timed');

    act(() => {
      jest.advanceTimersByTime(2000);
    });
    expect(getByTestId('backdrop-last-close').props.children).toBe('timeout');
    expect(getByTestId('backdrop-closed').props.children).toBe('1');
  });

  it('renders custom children instead of the loader', () => {
    const { getByTestId, queryByTestId } = renderScreen(BackdropScreen, { design });

    press(getByTestId('backdrop-open-custom'));
    expect(getByTestId('backdrop-custom-content')).toBeTruthy();
    expect(queryByTestId('backdrop-custom-indicator')).toBeNull();

    fireEvent.press(getByTestId('backdrop-custom-root'));
    expect(getByTestId('backdrop-last-close').props.children).toBe('custom');
  });
});
