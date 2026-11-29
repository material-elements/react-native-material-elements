import { act, fireEvent } from '@testing-library/react-native';
import RatingScreen from '../screens/Rating';
import { designs, renderScreen } from './renderScreen';

const press = { nativeEvent: { locationX: 0, locationY: 0 } };
const accessibilityAction = (actionName: string) => ({ nativeEvent: { actionName } });

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('Rating gallery screen (%s design)', design => {
  it('rates with the stars and counts the changes', () => {
    const { getByTestId } = renderScreen(RatingScreen, { design });

    expect(getByTestId('rating-basic-value').props.children).toBe('3');
    fireEvent.press(getByTestId('rating-basic-star-5'), press);
    expect(getByTestId('rating-basic-value').props.children).toBe('5');
    fireEvent.press(getByTestId('rating-basic-star-1'), press);
    expect(getByTestId('rating-basic-value').props.children).toBe('1');
    expect(getByTestId('rating-basic-changes').props.children).toBe('2');
  });

  it('selects half stars with the left half of a star', () => {
    const { getByTestId } = renderScreen(RatingScreen, { design });

    fireEvent.press(getByTestId('rating-half-star-4'), { nativeEvent: { locationX: 2, locationY: 2 } });
    expect(getByTestId('rating-half-value').props.children).toBe('3.5');
    fireEvent.press(getByTestId('rating-half-star-4'), { nativeEvent: { locationX: 1000, locationY: 2 } });
    expect(getByTestId('rating-half-value').props.children).toBe('4');
  });

  it('clears the rating when the current one is pressed again', () => {
    const { getByTestId } = renderScreen(RatingScreen, { design });

    fireEvent.press(getByTestId('rating-clear-star-2'), press);
    expect(getByTestId('rating-clear-value').props.children).toBe('0');
    fireEvent.press(getByTestId('rating-clear-star-3'), press);
    expect(getByTestId('rating-clear-value').props.children).toBe('3');
  });

  it('adjusts the rating with the accessibility actions', () => {
    const { getByTestId } = renderScreen(RatingScreen, { design });

    fireEvent(getByTestId('rating-basic'), 'accessibilityAction', accessibilityAction('increment'));
    expect(getByTestId('rating-basic-value').props.children).toBe('4');
    fireEvent(getByTestId('rating-basic'), 'accessibilityAction', accessibilityAction('decrement'));
    expect(getByTestId('rating-basic-value').props.children).toBe('3');
  });

  it('ignores the read only and the disabled ratings and resets', () => {
    const { getByTestId } = renderScreen(RatingScreen, { design });

    fireEvent.press(getByTestId('rating-readonly-star-1'), press);
    fireEvent.press(getByTestId('rating-disabled-star-5'), press);
    expect(getByTestId('rating-readonly-changes').props.children).toBe('0');
    expect(getByTestId('rating-disabled-changes').props.children).toBe('0');
    fireEvent.press(getByTestId('rating-basic-star-5'), press);
    fireEvent.press(getByTestId('rating-reset'), press);
    expect(getByTestId('rating-basic-value').props.children).toBe('3');
    expect(getByTestId('rating-basic-changes').props.children).toBe('0');
  });
});
