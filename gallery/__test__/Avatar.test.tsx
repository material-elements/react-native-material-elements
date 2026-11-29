import { cleanup, fireEvent } from '@testing-library/react-native';
import AvatarScreen from '../screens/Avatar';
import { designs, renderScreen } from './renderScreen';

const nativeEvent = { nativeEvent: { locationX: 0, locationY: 0 } };

describe.each(designs)('Avatar gallery screen (%s design)', design => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('counts the presses of the pressable avatars', () => {
    const { getByTestId } = renderScreen(AvatarScreen, { design });

    expect(getByTestId('avatar-last-pressed').props.children).toBe('none');
    fireEvent.press(getByTestId('avatar-press-ocean'));
    fireEvent.press(getByTestId('avatar-press-forest'));
    fireEvent.press(getByTestId('avatar-press-forest'));
    expect(getByTestId('avatar-last-pressed').props.children).toBe('forest');
    expect(getByTestId('avatar-press-count').props.children).toBe('3');
  });

  it('cycles through the sizes', () => {
    const { getByTestId } = renderScreen(AvatarScreen, { design });

    expect(getByTestId('avatar-size-value').props.children).toBe('48');
    fireEvent.press(getByTestId('avatar-resize'), nativeEvent);
    expect(getByTestId('avatar-size-value').props.children).toBe('64');
    fireEvent.press(getByTestId('avatar-resize'), nativeEvent);
    fireEvent.press(getByTestId('avatar-resize'), nativeEvent);
    expect(getByTestId('avatar-size-value').props.children).toBe('32');
  });
});
