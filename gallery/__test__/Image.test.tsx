import { cleanup, fireEvent } from '@testing-library/react-native';
import ImageScreen from '../screens/Image';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) =>
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });

describe.each(designs)('Image gallery screen (%s design)', design => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('reports the load and the presses of an image', () => {
    const { getByTestId } = renderScreen(ImageScreen, { design });

    expect(getByTestId('image-loaded').props.children).toBe('no');
    fireEvent(getByTestId('image-onload'), 'load');
    expect(getByTestId('image-loaded').props.children).toBe('yes');

    fireEvent.press(getByTestId('image-press'));
    fireEvent.press(getByTestId('image-press'));
    expect(getByTestId('image-press-count').props.children).toBe('2');
  });

  it('switches the columns of the image list and selects an item', () => {
    const { getByTestId } = renderScreen(ImageScreen, { design });

    expect(getByTestId('image-list-columns').props.children).toBe('2');
    expect(getByTestId('image-list-item-5')).toBeTruthy();
    press(getByTestId('image-list-toggle-columns'));
    expect(getByTestId('image-list-columns').props.children).toBe('3');
    press(getByTestId('image-list-toggle-columns'));
    expect(getByTestId('image-list-columns').props.children).toBe('2');

    expect(getByTestId('image-list-selected').props.children).toBe('none');
    fireEvent.press(getByTestId('image-list-press-3'));
    expect(getByTestId('image-list-selected').props.children).toBe('item-3');
  });
});
