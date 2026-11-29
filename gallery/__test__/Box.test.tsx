import { cleanup, fireEvent } from '@testing-library/react-native';
import BoxScreen from '../screens/Box';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) =>
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });
const layout = (width: number) => ({ nativeEvent: { layout: { x: 0, y: 0, width, height: 50 } } });

describe.each(designs)('Box gallery screen (%s design)', design => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('toggles the direction and cycles the size of the layout demo', () => {
    const { getByTestId } = renderScreen(BoxScreen, { design });

    expect(getByTestId('box-direction').props.children).toBe('column');
    press(getByTestId('box-toggle-direction'));
    expect(getByTestId('box-direction').props.children).toBe('row');

    expect(getByTestId('box-size').props.children).toBe('40');
    press(getByTestId('box-next-size'));
    expect(getByTestId('box-size').props.children).toBe('56');
    press(getByTestId('box-next-size'));
    press(getByTestId('box-next-size'));
    expect(getByTestId('box-size').props.children).toBe('40');
  });

  it('limits the container width and toggles the gutters', () => {
    const { getByTestId } = renderScreen(BoxScreen, { design });

    fireEvent(getByTestId('box-container-parent'), 'layout', layout(300));
    fireEvent(getByTestId('box-container'), 'layout', layout(300));
    expect(getByTestId('box-container-max-width').props.children).toBe('none');
    expect(getByTestId('box-container-width').props.children).toBe('100%');

    press(getByTestId('box-container-next-width'));
    expect(getByTestId('box-container-max-width').props.children).toBe('xs');
    fireEvent(getByTestId('box-container'), 'layout', layout(120));
    expect(getByTestId('box-container-width').props.children).toBe('40%');

    expect(getByTestId('box-container-gutters').props.children).toBe('on');
    press(getByTestId('box-container-toggle-gutters'));
    expect(getByTestId('box-container-gutters').props.children).toBe('off');
  });
});
