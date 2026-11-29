import { cleanup, fireEvent } from '@testing-library/react-native';
import StackScreen from '../screens/Stack';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) =>
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });

describe.each(designs)('Stack gallery screen (%s design)', design => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('changes the spacing, the direction and the children of the controlled stack', () => {
    const { getByTestId, queryByTestId } = renderScreen(StackScreen, { design });

    expect(getByTestId('stack-spacing').props.children).toBe('8');
    press(getByTestId('stack-spacing-inc'));
    expect(getByTestId('stack-spacing').props.children).toBe('16');
    press(getByTestId('stack-spacing-dec'));
    press(getByTestId('stack-spacing-dec'));
    press(getByTestId('stack-spacing-dec'));
    expect(getByTestId('stack-spacing').props.children).toBe('0');

    expect(getByTestId('stack-direction').props.children).toBe('column');
    press(getByTestId('stack-toggle-direction'));
    expect(getByTestId('stack-direction').props.children).toBe('row');

    expect(getByTestId('stack-count').props.children).toBe('3');
    press(getByTestId('stack-add'));
    expect(getByTestId('stack-count').props.children).toBe('4');
    expect(getByTestId('stack-controlled-item-4')).toBeTruthy();
    press(getByTestId('stack-remove'));
    press(getByTestId('stack-remove'));
    expect(getByTestId('stack-count').props.children).toBe('2');
    expect(queryByTestId('stack-controlled-item-3')).toBeNull();
  });

  it('reports the pressed button of the button stack', () => {
    const { getByTestId } = renderScreen(StackScreen, { design });

    expect(getByTestId('stack-pressed').props.children).toBe('none');
    press(getByTestId('stack-button-cancel'));
    expect(getByTestId('stack-pressed').props.children).toBe('cancel');
    press(getByTestId('stack-button-save'));
    expect(getByTestId('stack-pressed').props.children).toBe('save');
  });
});
