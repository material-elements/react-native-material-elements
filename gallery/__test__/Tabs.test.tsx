import { act, fireEvent } from '@testing-library/react-native';
import TabsScreen from '../screens/Tabs';
import { designs, renderScreen } from './renderScreen';

const nativeEvent = { nativeEvent: { locationX: 0, locationY: 0 } };

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('Tabs gallery screen (%s design)', design => {
  it('selects a tab and shows its content', () => {
    const { getByTestId } = renderScreen(TabsScreen, { design });

    expect(getByTestId('tabs-basic-index').props.children).toBe('0');
    fireEvent.press(getByTestId('tabs-basic-tab-2'), nativeEvent);
    expect(getByTestId('tabs-basic-index').props.children).toBe('2');
    expect(getByTestId('tabs-basic-value').props.children).toBe('2');
    expect(getByTestId('tabs-basic-content').props.children).toBe('Content of Shared');
    expect(getByTestId('tabs-basic-changes').props.children).toBe('1');
  });

  it('keeps the selection of the uncontrolled tabs', () => {
    const { getByTestId } = renderScreen(TabsScreen, { design });

    expect(getByTestId('tabs-uncontrolled-index').props.children).toBe('1');
    fireEvent.press(getByTestId('tabs-uncontrolled-tab-0'), nativeEvent);
    expect(getByTestId('tabs-uncontrolled-index').props.children).toBe('0');
  });

  it('reports the value of the selected tab and ignores the disabled tab', () => {
    const { getByTestId } = renderScreen(TabsScreen, { design });

    expect(getByTestId('tabs-icons-value').props.children).toBe('inbox');
    fireEvent.press(getByTestId('tabs-icons-tab-2'), nativeEvent);
    expect(getByTestId('tabs-icons-value').props.children).toBe('spam');
    fireEvent.press(getByTestId('tabs-icons-tab-3'), nativeEvent);
    expect(getByTestId('tabs-icons-value').props.children).toBe('spam');
    expect(getByTestId('tabs-icons-badge-2')).toBeTruthy();
  });

  it('does not change the selection of disabled tabs', () => {
    const { getByTestId } = renderScreen(TabsScreen, { design });

    fireEvent.press(getByTestId('tabs-disabled-tab-1'), nativeEvent);
    expect(getByTestId('tabs-disabled-index').props.children).toBe('0');
  });
});
