import { act, fireEvent } from '@testing-library/react-native';
import { Linking } from 'react-native';
import LinkScreen from '../screens/Link';
import { designs, renderScreen } from './renderScreen';

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe.each(designs)('Link gallery screen (%s design)', design => {
  it('counts the presses and never opens the href', () => {
    const openURL = jest.spyOn(Linking, 'openURL');
    const { getByTestId } = renderScreen(LinkScreen, { design });

    expect(getByTestId('link-basic-count').props.children).toBe('0');
    fireEvent.press(getByTestId('link-basic'));
    fireEvent.press(getByTestId('link-no-href'));
    expect(getByTestId('link-basic-last').props.children).toBe('no-href');
    expect(getByTestId('link-basic-count').props.children).toBe('2');
    expect(openURL).not.toHaveBeenCalled();
  });

  it('presses the inline, variant and styled links', () => {
    const { getByTestId } = renderScreen(LinkScreen, { design });

    fireEvent.press(getByTestId('link-inline-privacy'));
    expect(getByTestId('link-inline-last').props.children).toBe('privacy');
    fireEvent.press(getByTestId('link-variant-error'));
    expect(getByTestId('link-variants-last').props.children).toBe('error');
    fireEvent.press(getByTestId('link-no-underline'));
    expect(getByTestId('link-style-last').props.children).toBe('no-underline');
    fireEvent.press(getByTestId('link-h4'));
    expect(getByTestId('link-typography-last').props.children).toBe('h4');
  });

  it('does not make the disabled link pressable', () => {
    const { getByTestId } = renderScreen(LinkScreen, { design });

    expect(getByTestId('link-basic').props.onPress).toBeInstanceOf(Function);
    expect(getByTestId('link-disabled').props.onPress).toBeUndefined();
  });
});
