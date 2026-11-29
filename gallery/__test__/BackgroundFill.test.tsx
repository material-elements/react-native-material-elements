import { cleanup, fireEvent } from '@testing-library/react-native';
import BackgroundFillScreen from '../screens/BackgroundFill';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) =>
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });

describe.each(designs)('BackgroundFill gallery screen (%s design)', design => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('renders the content above the image', () => {
    const { getByTestId } = renderScreen(BackgroundFillScreen, { design });

    expect(getByTestId('background-fill-plain-title')).toBeTruthy();
    expect(getByTestId('background-fill-overlay-title')).toBeTruthy();
  });

  it('toggles the overlay, cycles the resize mode and presses the content button', () => {
    const { getByTestId } = renderScreen(BackgroundFillScreen, { design });

    expect(getByTestId('background-fill-overlay-value').props.children).toBe('on');
    press(getByTestId('background-fill-toggle-overlay'));
    expect(getByTestId('background-fill-overlay-value').props.children).toBe('off');

    expect(getByTestId('background-fill-resize-mode').props.children).toBe('cover');
    press(getByTestId('background-fill-next-mode'));
    expect(getByTestId('background-fill-resize-mode').props.children).toBe('contain');
    press(getByTestId('background-fill-next-mode'));
    expect(getByTestId('background-fill-resize-mode').props.children).toBe('stretch');
    press(getByTestId('background-fill-next-mode'));
    expect(getByTestId('background-fill-resize-mode').props.children).toBe('cover');

    expect(getByTestId('background-fill-pressed').props.children).toBe('0');
    press(getByTestId('background-fill-action'));
    press(getByTestId('background-fill-action'));
    expect(getByTestId('background-fill-pressed').props.children).toBe('2');
  });
});
