import { act, fireEvent } from '@testing-library/react-native';
import TextScreen from '../screens/Text';
import { designs, renderScreen } from './renderScreen';

const press = { nativeEvent: { locationX: 0, locationY: 0 } };

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('Text gallery screen (%s design)', design => {
  it('renders every variation', () => {
    const { getByTestId } = renderScreen(TextScreen, { design });

    ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'body1', 'body2', 'caption'].forEach(variation => {
      expect(getByTestId(`text-variation-${variation}`).props.children).toBe(`${variation} - The quick brown fox`);
    });
  });

  it('truncates the text with maxLength', () => {
    const { getByTestId } = renderScreen(TextScreen, { design });

    expect(getByTestId('text-max-length').props.children).toBe('This sentence is cut...');
  });

  it('toggles the error, active and disabled states', () => {
    const { getByTestId } = renderScreen(TextScreen, { design });

    fireEvent.press(getByTestId('text-toggle-error'), press);
    fireEvent.press(getByTestId('text-toggle-active'), press);
    fireEvent.press(getByTestId('text-toggle-disabled'), press);
    expect(getByTestId('text-error-value').props.children).toBe('true');
    expect(getByTestId('text-active-value').props.children).toBe('true');
    expect(getByTestId('text-disabled-value').props.children).toBe('true');
  });

  it('counts the presses of the text and resets', () => {
    const { getByTestId } = renderScreen(TextScreen, { design });

    fireEvent.press(getByTestId('text-press'));
    fireEvent.press(getByTestId('text-press'));
    expect(getByTestId('text-pressed').props.children).toBe('2');
    fireEvent.press(getByTestId('text-reset'), press);
    expect(getByTestId('text-pressed').props.children).toBe('0');
  });
});
