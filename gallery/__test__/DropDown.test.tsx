import { act, fireEvent } from '@testing-library/react-native';
import { View } from 'react-native';
import { ReactTestInstance } from 'react-test-renderer';
import DropDownScreen from '../screens/DropDown';
import { designs, renderScreen } from './renderScreen';

const nativeEvent = { nativeEvent: { locationX: 0, locationY: 0 } };

beforeEach(() => {
  jest.useFakeTimers();
  jest.spyOn(View.prototype, 'measure').mockImplementation(callback => callback(0, 0, 300, 50, 16, 200));
});
afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
  jest.restoreAllMocks();
});

const layout = { nativeEvent: { layout: { x: 0, y: 0, width: 300, height: 50 } } };

// The input is not editable / `pointerEvents="none"`, so the layout handler is invoked directly
const layoutInput = (input: ReactTestInstance) =>
  act(() => {
    input.props.onLayout(layout);
  });

describe.each(designs)('DropDown gallery screen (%s design)', design => {
  it('selects an item of the basic dropdown', () => {
    const { getByTestId, getAllByTestId } = renderScreen(DropDownScreen, { design });

    layoutInput(getByTestId('drop-down-basic-input'));
    fireEvent.press(getByTestId('drop-down-basic'), nativeEvent);
    expect(getByTestId('drop-down-basic-opened').props.children).toBe('1');

    fireEvent.press(getAllByTestId('drop-down-basic-item')[2], nativeEvent);
    expect(getByTestId('drop-down-basic-selected').props.children).toBe('Cherry');
  });

  it('selects several items and filters them with the search field', () => {
    const { getByTestId, getAllByTestId } = renderScreen(DropDownScreen, { design });

    layoutInput(getByTestId('drop-down-multi-input'));
    fireEvent.press(getByTestId('drop-down-multi'), nativeEvent);
    fireEvent.press(getAllByTestId('drop-down-multi-item')[0], nativeEvent);
    fireEvent.press(getAllByTestId('drop-down-multi-item')[1], nativeEvent);
    expect(getByTestId('drop-down-multi-selected').props.children).toBe('Apple,Banana');
    expect(getByTestId('drop-down-multi-count').props.children).toBe('2');

    fireEvent.changeText(getByTestId('drop-down-multi-search'), 'fig');
    expect(getAllByTestId('drop-down-multi-item')).toHaveLength(1);
    fireEvent.press(getAllByTestId('drop-down-multi-item')[0], nativeEvent);
    expect(getByTestId('drop-down-multi-selected').props.children).toBe('Apple,Banana,Fig');

    fireEvent.press(getAllByTestId('drop-down-multi-item')[0], nativeEvent);
    expect(getByTestId('drop-down-multi-selected').props.children).toBe('Apple,Banana');
  });

  it('owns the selection of the controlled dropdown', () => {
    const { getByTestId } = renderScreen(DropDownScreen, { design });

    expect(getByTestId('drop-down-controlled-selected').props.children).toBe('Banana');
    fireEvent.press(getByTestId('drop-down-controlled-cherry'), nativeEvent);
    expect(getByTestId('drop-down-controlled-selected').props.children).toBe('Cherry');
    fireEvent.press(getByTestId('drop-down-controlled-clear'), nativeEvent);
    expect(getByTestId('drop-down-controlled-selected').props.children).toBe('none');
  });
});
