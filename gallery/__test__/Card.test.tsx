import { cleanup, fireEvent } from '@testing-library/react-native';
import CardScreen from '../screens/Card';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) =>
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });

describe.each(designs)('Card gallery screen (%s design)', design => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('reports the pressed actions and ignores the disabled one', () => {
    const { getByTestId } = renderScreen(CardScreen, { design });

    expect(getByTestId('card-last-action').props.children).toBe('none');
    press(getByTestId('card-action-share'));
    expect(getByTestId('card-last-action').props.children).toBe('share');
    press(getByTestId('card-action-more'));
    expect(getByTestId('card-last-action').props.children).toBe('more');
    press(getByTestId('card-action-disabled'));
    expect(getByTestId('card-last-action').props.children).toBe('more');
    expect(getByTestId('card-action-count').props.children).toBe('2');
  });

  it('toggles the like action', () => {
    const { getByTestId, getByText } = renderScreen(CardScreen, { design });

    expect(getByTestId('card-liked').props.children).toBe('false');
    press(getByTestId('card-action-like'));
    expect(getByTestId('card-liked').props.children).toBe('true');
    expect(getByText('Liked')).toBeTruthy();
    press(getByTestId('card-action-like'));
    expect(getByTestId('card-liked').props.children).toBe('false');
  });
});
