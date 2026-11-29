import { act, cleanup, fireEvent } from '@testing-library/react-native';
import DrawerScreen from '../screens/Drawer';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) => {
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });
  act(() => {
    jest.advanceTimersByTime(500);
  });
};

describe.each(designs)('Drawer gallery screen (%s design)', design => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('opens the left drawer, presses an item and closes with the backdrop', () => {
    const { getByTestId, queryByTestId } = renderScreen(DrawerScreen, { design });

    expect(queryByTestId('drawer-left-item-inbox')).toBeNull();
    press(getByTestId('drawer-open-left'));
    expect(getByTestId('drawer-open-state').props.children).toBe('left');

    press(getByTestId('drawer-left-item-sent'));
    expect(getByTestId('drawer-last-item').props.children).toBe('left:Sent');
    expect(getByTestId('drawer-open-state').props.children).toBe('none');
    expect(queryByTestId('drawer-left-item-sent')).toBeNull();

    press(getByTestId('drawer-open-left'));
    press(getByTestId('drawer-left-backdrop'));
    expect(getByTestId('drawer-open-state').props.children).toBe('none');
    expect(getByTestId('drawer-closed').props.children).toBe('1');
  });

  it('opens the right and the locked drawer', () => {
    const { getByTestId } = renderScreen(DrawerScreen, { design });

    press(getByTestId('drawer-open-right'));
    press(getByTestId('drawer-right-item-drafts'));
    expect(getByTestId('drawer-last-item').props.children).toBe('right:Drafts');

    press(getByTestId('drawer-open-locked'));
    press(getByTestId('drawer-locked-backdrop'));
    expect(getByTestId('drawer-open-state').props.children).toBe('locked');
    press(getByTestId('drawer-locked-done'));
    expect(getByTestId('drawer-open-state').props.children).toBe('none');
  });

  it('toggles the persistent drawer', () => {
    const { getByTestId, queryByTestId } = renderScreen(DrawerScreen, { design });

    expect(getByTestId('drawer-persistent')).toBeTruthy();
    press(getByTestId('drawer-sidebar-toggle'));
    expect(getByTestId('drawer-sidebar-open').props.children).toBe('false');
    expect(queryByTestId('drawer-persistent')).toBeNull();

    press(getByTestId('drawer-sidebar-toggle'));
    expect(getByTestId('drawer-persistent')).toBeTruthy();
  });
});
