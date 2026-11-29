import { cleanup, fireEvent } from '@testing-library/react-native';
import AppBarScreen from '../screens/AppBar';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) =>
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });

describe.each(designs)('AppBar gallery screen (%s design)', design => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('renders the bars and reports the pressed action', () => {
    const { getByTestId, getByText } = renderScreen(AppBarScreen, { design });

    expect(getByText('Inbox')).toBeTruthy();
    expect(getByText('Messages')).toBeTruthy();
    expect(getByTestId('app-bar-last-action').props.children).toBe('none');

    press(getByTestId('app-bar-back'));
    expect(getByTestId('app-bar-last-action').props.children).toBe('back');
    press(getByTestId('app-bar-compose'));
    expect(getByTestId('app-bar-last-action').props.children).toBe('compose');
    press(getByTestId('app-bar-done'));
    press(getByTestId('app-bar-done'));
    expect(getByTestId('app-bar-last-action').props.children).toBe('done');
    expect(getByTestId('app-bar-action-count').props.children).toBe('4');
  });
});
