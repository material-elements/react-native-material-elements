import { AccessibilityInfo } from 'react-native';
import { act, fireEvent } from '@testing-library/react-native';
import NavigationBarScreen from '../screens/NavigationBar';
import { designs, renderScreen } from './renderScreen';

beforeEach(() => {
  jest.useFakeTimers();
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockReturnValue(new Promise(() => undefined));
});
afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.restoreAllMocks();
  jest.useRealTimers();
});

describe.each(designs)('NavigationBar gallery screen (%s design)', design => {
  it('selects an item and reports its value', () => {
    const { getByTestId } = renderScreen(NavigationBarScreen, { design });

    expect(getByTestId('navigation-bar-basic-value').props.children).toBe('home');
    fireEvent.press(getByTestId('navigation-bar-basic-item-2'));
    expect(getByTestId('navigation-bar-basic-value').props.children).toBe('favorites');
    expect(getByTestId('navigation-bar-basic-changes').props.children).toBe('1');
  });

  it('keeps the selection of the uncontrolled bar', () => {
    const { getByTestId } = renderScreen(NavigationBarScreen, { design });

    fireEvent.press(getByTestId('navigation-bar-uncontrolled-item-3'));
    expect(getByTestId('navigation-bar-uncontrolled-item-3').props.accessibilityState).toEqual(
      expect.objectContaining({ selected: true }),
    );
    expect(getByTestId('navigation-bar-uncontrolled-value').props.children).toBe('profile');
  });

  it('ignores disabled items and disabled bars', () => {
    const { getByTestId } = renderScreen(NavigationBarScreen, { design });

    fireEvent.press(getByTestId('navigation-bar-badges-item-3'));
    expect(getByTestId('navigation-bar-badges-changes').props.children).toBe('0');
    fireEvent.press(getByTestId('navigation-bar-disabled-item-1'));
    expect(getByTestId('navigation-bar-disabled-changes').props.children).toBe('0');
  });
});
