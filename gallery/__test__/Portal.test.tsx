import { act, cleanup, fireEvent } from '@testing-library/react-native';
import PortalScreen from '../screens/Portal';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) => {
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });
  act(() => {
    jest.advanceTimersByTime(500);
  });
};

describe.each(designs)('Portal gallery screen (%s design)', design => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('opens the portal and closes it with its button', () => {
    const { getByTestId, queryByTestId } = renderScreen(PortalScreen, { design });

    expect(queryByTestId('portal-center-content')).toBeNull();
    press(getByTestId('portal-open-center'));
    expect(getByTestId('portal-open-state').props.children).toBe('center');
    expect(getByTestId('portal-center-content')).toBeTruthy();

    press(getByTestId('portal-center-close'));
    expect(getByTestId('portal-open-state').props.children).toBe('none');
    expect(getByTestId('portal-last-action').props.children).toBe('center-close');
    expect(queryByTestId('portal-center-content')).toBeNull();
  });

  it('calls onClose when the area outside of the content is pressed', () => {
    const { getByTestId } = renderScreen(PortalScreen, { design });

    press(getByTestId('portal-open-top-left'));
    expect(getByTestId('portal-top-left-content')).toBeTruthy();
    fireEvent.press(getByTestId('portal-top-left-backdrop'));

    expect(getByTestId('portal-open-state').props.children).toBe('none');
    expect(getByTestId('portal-closed').props.children).toBe('1');
  });
});
