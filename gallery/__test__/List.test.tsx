import { cleanup, fireEvent } from '@testing-library/react-native';
import ListScreen from '../screens/List';
import { designs, renderScreen } from './renderScreen';

const nativeEvent = { nativeEvent: { locationX: 0, locationY: 0 } };
const press = (element: Parameters<typeof fireEvent.press>[0]) => fireEvent.press(element, nativeEvent);

describe.each(designs)('List gallery screen (%s design)', design => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('reports the pressed rows and ignores the disabled one', () => {
    const { getByTestId } = renderScreen(ListScreen, { design });

    expect(getByTestId('list-last-pressed').props.children).toBe('none');
    press(getByTestId('list-item-2'));
    expect(getByTestId('list-last-pressed').props.children).toBe('item-2');
    press(getByTestId('list-avatar-item-3'));
    expect(getByTestId('list-last-pressed').props.children).toBe('avatar-3');
    press(getByTestId('list-item-disabled'));
    expect(getByTestId('list-last-pressed').props.children).toBe('avatar-3');
    expect(getByTestId('list-press-count').props.children).toBe('2');
  });

  it('selects a row and shows the selection', () => {
    const { getByTestId } = renderScreen(ListScreen, { design });

    expect(getByTestId('list-selected').props.children).toBe('Inbox');
    press(getByTestId('list-select-2'));
    expect(getByTestId('list-selected').props.children).toBe('Sent');
    press(getByTestId('list-select-1'));
    expect(getByTestId('list-selected').props.children).toBe('Drafts');
  });

  it('handles the adornments and the long press', () => {
    const { getByTestId } = renderScreen(ListScreen, { design });

    press(getByTestId('list-chevron'));
    expect(getByTestId('list-chevron-count').props.children).toBe('1');

    expect(getByTestId('list-notifications-value').props.children).toBe('off');
    press(getByTestId('list-switch'));
    expect(getByTestId('list-notifications-value').props.children).toBe('on');

    press(getByTestId('list-root-row'));
    expect(getByTestId('list-root-count').props.children).toBe('1');

    expect(getByTestId('list-long-pressed').props.children).toBe('none');
    fireEvent(getByTestId('list-item-long'), 'longPress', nativeEvent);
    expect(getByTestId('list-long-pressed').props.children).toBe('long');
  });
});
