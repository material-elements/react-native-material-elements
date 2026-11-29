import { cleanup, fireEvent } from '@testing-library/react-native';
import DividerScreen from '../screens/Divider';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) =>
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });

describe.each(designs)('Divider gallery screen (%s design)', design => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('cycles the variant and toggles the orientation', () => {
    const { getByTestId } = renderScreen(DividerScreen, { design });

    expect(getByTestId('divider-variant').props.children).toBe('fullWidth');
    expect(getByTestId('divider-orientation').props.children).toBe('horizontal');

    press(getByTestId('divider-next-variant'));
    expect(getByTestId('divider-variant').props.children).toBe('middle');
    press(getByTestId('divider-next-variant'));
    press(getByTestId('divider-next-variant'));
    expect(getByTestId('divider-variant').props.children).toBe('endSpacing');
    press(getByTestId('divider-next-variant'));
    expect(getByTestId('divider-variant').props.children).toBe('fullWidth');

    press(getByTestId('divider-toggle-orientation'));
    expect(getByTestId('divider-orientation').props.children).toBe('vertical');
    press(getByTestId('divider-toggle-orientation'));
    expect(getByTestId('divider-orientation').props.children).toBe('horizontal');
  });

  it('renders the start and end lines of a divider with a child', () => {
    const { getByTestId } = renderScreen(DividerScreen, { design });

    expect(getByTestId('divider-text-left-start')).toBeTruthy();
    expect(getByTestId('divider-text-right-end')).toBeTruthy();
  });
});
