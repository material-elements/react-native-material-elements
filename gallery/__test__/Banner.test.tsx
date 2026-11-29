import { act, cleanup, fireEvent } from '@testing-library/react-native';
import BannerScreen from '../screens/Banner';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) => {
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });
  act(() => {
    jest.advanceTimersByTime(100);
  });
};

describe.each(designs)('Banner gallery screen (%s design)', design => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('shows the action that was pressed and ignores a disabled action', () => {
    const { getByTestId } = renderScreen(BannerScreen, { design });

    expect(getByTestId('banner-last-action').props.children).toBe('none');
    fireEvent.press(getByTestId('banner-action-manage'));
    expect(getByTestId('banner-last-action').props.children).toBe('manage');

    fireEvent.press(getByTestId('banner-action-disabled'));
    expect(getByTestId('banner-last-action').props.children).toBe('manage');
  });

  it('dismisses the uncontrolled banner and shows it again', () => {
    const { getByTestId, queryByTestId } = renderScreen(BannerScreen, { design });

    fireEvent.press(getByTestId('banner-dismissible-close'));
    expect(getByTestId('banner-closed').props.children).toBe('1');
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(queryByTestId('banner-dismissible')).toBeNull();

    press(getByTestId('banner-dismissible-reset'));
    expect(getByTestId('banner-dismissible')).toBeTruthy();
  });

  it('toggles the controlled banner', () => {
    const { getByTestId, queryByTestId } = renderScreen(BannerScreen, { design });

    expect(getByTestId('banner-controlled-visible').props.children).toBe('true');
    fireEvent.press(getByTestId('banner-controlled-close'));
    expect(getByTestId('banner-controlled-visible').props.children).toBe('false');
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(queryByTestId('banner-controlled')).toBeNull();

    press(getByTestId('banner-controlled-toggle'));
    expect(getByTestId('banner-controlled-visible').props.children).toBe('true');
    expect(getByTestId('banner-controlled')).toBeTruthy();
  });
});
