import { act, fireEvent } from '@testing-library/react-native';
import SegmentedControlScreen from '../screens/SegmentedControl';
import { designs, renderScreen } from './renderScreen';

const nativeEvent = { nativeEvent: { locationX: 0, locationY: 0 } };

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('SegmentedControl gallery screen (%s design)', design => {
  it('selects a segment', () => {
    const { getByTestId } = renderScreen(SegmentedControlScreen, { design });

    expect(getByTestId('segmented-control-basic-index').props.children).toBe('0');
    fireEvent.press(getByTestId('segmented-control-basic-2'), nativeEvent);
    expect(getByTestId('segmented-control-basic-index').props.children).toBe('2');
    expect(getByTestId('segmented-control-basic-title').props.children).toBe('Month');
  });

  it('starts from the preselected segment and supports icons and numbers', () => {
    const { getByTestId } = renderScreen(SegmentedControlScreen, { design });

    expect(getByTestId('segmented-control-preselected-title').props.children).toBe('Month');
    fireEvent.press(getByTestId('segmented-control-icons-1'), nativeEvent);
    expect(getByTestId('segmented-control-icons-title').props.children).toBe('Grid');
    fireEvent.press(getByTestId('segmented-control-numbers-4'), nativeEvent);
    expect(getByTestId('segmented-control-numbers-title').props.children).toBe('5');
  });
});
