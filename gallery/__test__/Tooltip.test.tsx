import { View } from 'react-native';
import { act, cleanup, fireEvent } from '@testing-library/react-native';
import TooltipScreen from '../screens/Tooltip';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) => {
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });
  act(() => {
    jest.advanceTimersByTime(500);
  });
};

describe.each(designs)('Tooltip gallery screen (%s design)', design => {
  beforeEach(() => {
    jest.useFakeTimers();
    // The overlay is positioned from the measured trigger, the jest View mock never calls the callback
    (View.prototype.measureInWindow as jest.Mock).mockImplementation((callback: (...values: number[]) => void) =>
      callback(40, 300, 80, 32),
    );
  });

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('opens a tooltip with a press and closes it with the backdrop', () => {
    const { getByTestId, queryByTestId } = renderScreen(TooltipScreen, { design });

    expect(queryByTestId('tooltip-top-content')).toBeNull();
    press(getByTestId('tooltip-top'));
    expect(getByTestId('tooltip-top-content')).toBeTruthy();
    expect(getByTestId('tooltip-last-event').props.children).toBe('top:open');

    press(getByTestId('tooltip-top-backdrop'));
    expect(getByTestId('tooltip-last-event').props.children).toBe('top:close');
    expect(queryByTestId('tooltip-top-content')).toBeNull();
  });

  it('opens the long press tooltip only with a long press and ignores a disabled one', () => {
    const { getByTestId, queryByTestId } = renderScreen(TooltipScreen, { design });

    press(getByTestId('tooltip-longpress'));
    expect(queryByTestId('tooltip-longpress-content')).toBeNull();

    fireEvent(getByTestId('tooltip-longpress'), 'longPress');
    act(() => {
      jest.advanceTimersByTime(500);
    });
    expect(getByTestId('tooltip-longpress-content')).toBeTruthy();

    press(getByTestId('tooltip-disabled'));
    expect(queryByTestId('tooltip-disabled-content')).toBeNull();
  });

  it('drives the controlled tooltip and the interactive popover', () => {
    const { getByTestId, queryByTestId } = renderScreen(TooltipScreen, { design });

    press(getByTestId('tooltip-controlled-toggle'));
    expect(getByTestId('tooltip-controlled-open').props.children).toBe('true');
    expect(getByTestId('tooltip-controlled-content')).toBeTruthy();
    press(getByTestId('tooltip-controlled-backdrop'));
    expect(getByTestId('tooltip-controlled-open').props.children).toBe('false');

    press(getByTestId('popover-rich-toggle'));
    press(getByTestId('popover-rich-action'));
    expect(getByTestId('popover-action-count').props.children).toBe('1');
    expect(getByTestId('popover-controlled-open').props.children).toBe('false');
    expect(queryByTestId('popover-rich-content')).toBeNull();
  });
});
