import { act, fireEvent } from '@testing-library/react-native';
import { View } from 'react-native';
import MenuScreen from '../screens/Menu';
import { designs, renderScreen } from './renderScreen';

const nativeEvent = { nativeEvent: { locationX: 0, locationY: 0 } };

beforeEach(() => {
  jest.useFakeTimers();
  jest.spyOn(View.prototype, 'measure').mockImplementation(callback => callback(0, 0, 120, 40, 20, 200));
});
afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe.each(designs)('Menu gallery screen (%s design)', design => {
  it('opens the menu and reports the chosen action', () => {
    const { getByTestId } = renderScreen(MenuScreen, { design });

    expect(getByTestId('menu-basic-state').props.children).toBe('closed');
    fireEvent.press(getByTestId('menu-basic-trigger'), nativeEvent);
    expect(getByTestId('menu-basic-state').props.children).toBe('open');

    fireEvent.press(getByTestId('menu-basic-item-duplicate'), nativeEvent);
    expect(getByTestId('menu-basic-action').props.children).toBe('Duplicate');
    expect(getByTestId('menu-basic-state').props.children).toBe('closed');
  });

  it('closes the menu from the backdrop', () => {
    const { getByTestId } = renderScreen(MenuScreen, { design });

    fireEvent.press(getByTestId('menu-full-width-trigger'), nativeEvent);
    expect(getByTestId('menu-full-width-state').props.children).toBe('open');
    fireEvent.press(getByTestId('menu-full-width-backdrop'));
    expect(getByTestId('menu-full-width-state').props.children).toBe('closed');
    expect(getByTestId('menu-full-width-dismissed').props.children).toBe('1');
  });
});
