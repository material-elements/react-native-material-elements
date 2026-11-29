import { cleanup, fireEvent, within } from '@testing-library/react-native';
import BadgeScreen from '../screens/Badge';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) =>
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });

describe.each(designs)('Badge gallery screen (%s design)', design => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('shows the count in the badge and never goes below 0', () => {
    const { getByTestId } = renderScreen(BadgeScreen, { design });
    const badge = () => within(getByTestId('badge-count-badge'));

    expect(getByTestId('badge-count').props.children).toBe('3');
    press(getByTestId('badge-inc'));
    expect(getByTestId('badge-count').props.children).toBe('4');
    expect(badge().getByText('4')).toBeTruthy();

    press(getByTestId('badge-set-100'));
    expect(getByTestId('badge-count').props.children).toBe('100');
    expect(badge().getByText('99+')).toBeTruthy();

    for (let i = 0; i < 101; i++) {
      press(getByTestId('badge-dec'));
    }
    expect(getByTestId('badge-count').props.children).toBe('0');
  });

  it('toggles the visibility', () => {
    const { getByTestId } = renderScreen(BadgeScreen, { design });

    expect(getByTestId('badge-invisible').props.children).toBe('false');
    press(getByTestId('badge-toggle-invisible'));
    expect(getByTestId('badge-invisible').props.children).toBe('true');
    press(getByTestId('badge-toggle-invisible'));
    expect(getByTestId('badge-invisible').props.children).toBe('false');
  });
});
