import { act, fireEvent } from '@testing-library/react-native';
import CarouselScreen from '../screens/Carousel';
import { designs, renderScreen } from './renderScreen';

const nativeEvent = { nativeEvent: { locationX: 0, locationY: 0 } };

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('Carousel gallery screen (%s design)', design => {
  it('moves the controlled carousel with the buttons and clamps at the ends', () => {
    const { getByTestId } = renderScreen(CarouselScreen, { design });

    expect(getByTestId('carousel-index').props.children).toBe('0');
    fireEvent.press(getByTestId('carousel-prev'), nativeEvent);
    expect(getByTestId('carousel-index').props.children).toBe('0');
    fireEvent.press(getByTestId('carousel-next'), nativeEvent);
    expect(getByTestId('carousel-index').props.children).toBe('1');
    expect(getByTestId('carousel-controlled-indicator').props.accessibilityValue.now).toBe(2);
    fireEvent.press(getByTestId('carousel-prev'), nativeEvent);
    expect(getByTestId('carousel-index').props.children).toBe('0');
  });

  it('follows a swipe on the controlled carousel and autoplays the other one', () => {
    const { getByTestId, queryByTestId } = renderScreen(CarouselScreen, { design });
    fireEvent(getByTestId('carousel-controlled'), 'layout', { nativeEvent: { layout: { width: 300, height: 140 } } });

    fireEvent(getByTestId('carousel-controlled-list'), 'momentumScrollEnd', {
      nativeEvent: { contentOffset: { x: 600, y: 0 } },
    });
    expect(getByTestId('carousel-index').props.children).toBe('2');

    expect(getByTestId('carousel-autoplay-index').props.children).toBe('0');
    act(() => {
      jest.advanceTimersByTime(3000);
    });
    expect(getByTestId('carousel-autoplay-index').props.children).toBe('1');
    expect(queryByTestId('carousel-plain-indicator')).toBeNull();
  });
});
