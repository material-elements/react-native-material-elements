import { act, fireEvent } from '@testing-library/react-native';
import SliderScreen from '../screens/Slider';
import { designs, renderScreen } from './renderScreen';

const press = { nativeEvent: { locationX: 0, locationY: 0 } };
const accessibilityAction = (actionName: string) => ({ nativeEvent: { actionName } });

// PanResponder reads the pages of the active touch from the touch history of the responder events
const touchEvent = (x: number, active = true) => ({
  nativeEvent: { locationX: x, locationY: 20 },
  touchHistory: {
    indexOfSingleActiveTouch: 0,
    mostRecentTimeStamp: 1,
    numberActiveTouches: active ? 1 : 0,
    touchBank: [
      {
        touchActive: active,
        startPageX: x,
        startPageY: 20,
        startTimeStamp: 1,
        currentPageX: x,
        currentPageY: 20,
        currentTimeStamp: 1,
        previousPageX: x,
        previousPageY: 20,
        previousTimeStamp: 1,
      },
    ],
  },
});

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('Slider gallery screen (%s design)', design => {
  it('shows the value of the single slider while it changes', () => {
    const { getByTestId } = renderScreen(SliderScreen, { design });

    expect(getByTestId('slider-basic-value').props.children).toBe('30');
    fireEvent(getByTestId('slider-basic'), 'accessibilityAction', accessibilityAction('increment'));
    expect(getByTestId('slider-basic-value').props.children).toBe('31');
    expect(getByTestId('slider-basic-end').props.children).toBe('31');
    fireEvent(getByTestId('slider-basic'), 'accessibilityAction', accessibilityAction('decrement'));
    fireEvent(getByTestId('slider-basic'), 'accessibilityAction', accessibilityAction('decrement'));
    expect(getByTestId('slider-basic-value').props.children).toBe('29');
    expect(getByTestId('slider-basic-changes').props.children).toBe('3');
  });

  it('moves the value to the pressed position of the track', () => {
    const { getByTestId } = renderScreen(SliderScreen, { design });
    const slider = getByTestId('slider-basic');

    fireEvent(slider, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 300, height: 40 } } });
    fireEvent(slider, 'responderGrant', touchEvent(150));
    fireEvent(slider, 'responderRelease', touchEvent(150, false));
    expect(getByTestId('slider-basic-value').props.children).toBe('50');
    expect(getByTestId('slider-basic-end').props.children).toBe('50');
  });

  it('moves in steps of the stepped slider', () => {
    const { getByTestId } = renderScreen(SliderScreen, { design });

    fireEvent(getByTestId('slider-steps'), 'accessibilityAction', accessibilityAction('increment'));
    expect(getByTestId('slider-steps-value').props.children).toBe('50');
  });

  it('moves the thumbs of the range slider independently', () => {
    const { getByTestId } = renderScreen(SliderScreen, { design });

    expect(getByTestId('slider-range-value').props.children).toBe('20 - 80');
    fireEvent(getByTestId('slider-range-thumb-1'), 'accessibilityAction', accessibilityAction('decrement'));
    expect(getByTestId('slider-range-value').props.children).toBe('20 - 79');
    fireEvent(getByTestId('slider-range-thumb-0'), 'accessibilityAction', accessibilityAction('increment'));
    expect(getByTestId('slider-range-value').props.children).toBe('21 - 79');
    expect(getByTestId('slider-range-end').props.children).toBe('21 - 79');
  });

  it('ignores the disabled slider and resets the values', () => {
    const { getByTestId } = renderScreen(SliderScreen, { design });

    fireEvent(getByTestId('slider-disabled'), 'accessibilityAction', accessibilityAction('increment'));
    expect(getByTestId('slider-disabled-changes').props.children).toBe('0');
    fireEvent(getByTestId('slider-basic'), 'accessibilityAction', accessibilityAction('increment'));
    fireEvent.press(getByTestId('slider-reset'), press);
    expect(getByTestId('slider-basic-value').props.children).toBe('30');
    expect(getByTestId('slider-basic-changes').props.children).toBe('0');
  });
});
