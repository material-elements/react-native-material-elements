import React from 'react';
import { Linking, StyleSheet, Text as RnText } from 'react-native';
import { Link, Text, primary, red } from '../src';
import { act, fireEvent, render } from './test-utils';

const flat = (element: { props: { style?: unknown } }) => StyleSheet.flatten(element.props.style as never) as Record<string, any>;

describe('Link Component', () => {
  let openURL: jest.SpyInstance;

  beforeEach(() => {
    jest.useFakeTimers();
    openURL = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
  });

  afterEach(() => {
    openURL.mockRestore();
    jest.useRealTimers();
  });

  it('should render the children with the link role', () => {
    const { getByTestId, getByText } = render(<Link href="https://example.com">Docs</Link>);

    expect(getByText('Docs')).toBeTruthy();
    expect(getByTestId('link').props.accessibilityRole).toBe('link');
    expect(getByTestId('link').props.accessibilityState).toEqual({ disabled: false });
  });

  it('should forward the ref to the text', () => {
    const ref = React.createRef<RnText>();
    render(<Link ref={ref}>Docs</Link>);

    expect(ref.current).toBeTruthy();
  });

  it('should open the href with Linking.openURL', async () => {
    const { getByTestId } = render(<Link href="https://example.com">Docs</Link>);

    await act(async () => {
      fireEvent.press(getByTestId('link'));
    });

    expect(openURL).toHaveBeenCalledWith('https://example.com');
  });

  it('should call onPress instead of opening the href', async () => {
    const onPress = jest.fn();
    const { getByTestId } = render(
      <Link href="https://example.com" onPress={onPress}>
        Docs
      </Link>,
    );

    await act(async () => {
      fireEvent.press(getByTestId('link'));
    });

    expect(onPress).toHaveBeenCalledTimes(1);
    expect(openURL).not.toHaveBeenCalled();
  });

  it('should report a failure to open the href', async () => {
    const error = new Error('cannot open');
    openURL.mockRejectedValue(error);
    const onOpenError = jest.fn();
    const { getByTestId } = render(
      <Link href="bad://url" onOpenError={onOpenError}>
        Docs
      </Link>,
    );

    await act(async () => {
      fireEvent.press(getByTestId('link'));
    });

    expect(onOpenError).toHaveBeenCalledWith(error);
  });

  it('should swallow a failure to open the href without onOpenError', async () => {
    openURL.mockRejectedValue(new Error('cannot open'));
    const { getByTestId } = render(<Link href="bad://url">Docs</Link>);

    await act(async () => {
      fireEvent.press(getByTestId('link'));
    });

    expect(openURL).toHaveBeenCalledTimes(1);
  });

  it('should not be pressable without href and onPress', () => {
    const { getByTestId } = render(<Link>Docs</Link>);

    expect(getByTestId('link').props.onPress).toBeUndefined();
  });

  describe('disabled', () => {
    it('should not open the href nor call onPress and dim the text', () => {
      const onPress = jest.fn();
      const { getByTestId } = render(
        <>
          <Link testID="with-href" href="https://example.com" disabled>
            Docs
          </Link>
          <Link testID="with-press" onPress={onPress} disabled>
            Docs
          </Link>
        </>,
      );

      fireEvent.press(getByTestId('with-href'));

      expect(openURL).not.toHaveBeenCalled();
      expect(getByTestId('with-href').props.onPress).toBeUndefined();
      expect(getByTestId('with-press').props.onPress).toBeUndefined();
      expect(getByTestId('with-href').props.accessibilityState).toEqual({ disabled: true });
      expect(flat(getByTestId('with-href')).opacity).toBe(0.3);
    });

    it('should dim a disabled iOS link with the iOS opacity', () => {
      const { getByTestId } = render(
        <Link design="ios" href="https://example.com" disabled>
          Docs
        </Link>,
      );

      expect(flat(getByTestId('link')).opacity).toBe(0.4);
    });
  });

  describe('press feedback', () => {
    const press = (element: ReturnType<ReturnType<typeof render>['getByTestId']>) => {
      fireEvent(element, 'pressIn', { nativeEvent: {} });
    };

    it('should dim the pressed link and restore it on release, forwarding the press events', () => {
      const onPressIn = jest.fn();
      const onPressOut = jest.fn();
      const { getByTestId } = render(
        <Link href="https://example.com" design="ios" onPressIn={onPressIn} onPressOut={onPressOut}>
          Docs
        </Link>,
      );

      press(getByTestId('link'));
      expect(flat(getByTestId('link')).opacity).toBe(0.3);
      expect(onPressIn).toHaveBeenCalledTimes(1);

      fireEvent(getByTestId('link'), 'pressOut', { nativeEvent: {} });
      expect(flat(getByTestId('link')).opacity).toBeUndefined();
      expect(onPressOut).toHaveBeenCalledTimes(1);
    });

    it('should use a lighter feedback in Material design', () => {
      const { getByTestId } = render(<Link href="https://example.com">Docs</Link>);

      press(getByTestId('link'));

      expect(flat(getByTestId('link')).opacity).toBe(0.7);
    });

    it('should not dim a link that cannot be pressed', () => {
      const { getByTestId } = render(<Link>Docs</Link>);

      press(getByTestId('link'));

      expect(flat(getByTestId('link')).opacity).toBeUndefined();
    });
  });

  describe('styling', () => {
    it('should use the theme primary color, underlined, by default', () => {
      const { getByTestId } = render(<Link href="https://example.com">Docs</Link>);

      expect(flat(getByTestId('link'))).toEqual(
        expect.objectContaining({ color: primary[500], textDecorationLine: 'underline', textDecorationColor: primary[500] }),
      );
    });

    it('should support the color variants and the color prop', () => {
      const { getByTestId, rerender } = render(<Link variant="error">Docs</Link>);
      expect(flat(getByTestId('link')).color).toBe(red[500]);

      rerender(
        <Link variant="error" color="#123456">
          Docs
        </Link>,
      );
      expect(flat(getByTestId('link'))).toEqual(expect.objectContaining({ color: '#123456', textDecorationColor: '#123456' }));
    });

    it('should toggle the underline', () => {
      const { getByTestId, rerender } = render(<Link underline={false}>Docs</Link>);
      expect(flat(getByTestId('link')).textDecorationLine).toBeUndefined();

      rerender(
        <Link design="ios" underline>
          Docs
        </Link>,
      );
      expect(flat(getByTestId('link')).textDecorationLine).toBe('underline');
    });

    it('should apply style, sx, variation and a custom testID', () => {
      const { getByTestId } = render(
        <Link testID="docs" style={{ letterSpacing: 2 }} sx={{ m: 4 }} variation="h1">
          Docs
        </Link>,
      );

      expect(flat(getByTestId('docs'))).toEqual(expect.objectContaining({ letterSpacing: 2, margin: 4 }));
      expect(flat(getByTestId('docs')).fontSize).toBeGreaterThan(0);
    });

    it('should work nested inside a Text', () => {
      const { getByText } = render(
        <Text>
          Read the <Link href="https://example.com">docs</Link> first
        </Text>,
      );

      expect(getByText('docs')).toBeTruthy();
    });

    it.each(['v1', 'v2', 'v3', 'v4', 'v5'] as const)('should render in dark mode with theme version %s', themeVersion => {
      const { getByTestId } = render(<Link href="https://example.com">Docs</Link>, {
        themeProps: { themeVersion, mode: 'dark' },
      });

      expect(flat(getByTestId('link')).color).toBeTruthy();
    });
  });

  describe('design', () => {
    it('should render systemBlue without underline in iOS design', () => {
      const { getByTestId } = render(
        <Link design="ios" href="https://example.com">
          Docs
        </Link>,
      );

      expect(flat(getByTestId('link')).color).toBe('#007AFF');
      expect(flat(getByTestId('link')).textDecorationLine).toBeUndefined();
    });

    it('should map the iOS variants on the iOS colors and use the dark blue in dark mode', () => {
      const { getByTestId, rerender } = render(
        <Link design="ios" variant="success">
          Docs
        </Link>,
      );
      expect(flat(getByTestId('link')).color).toBe('#34C759');

      rerender(
        <Link design="ios" variant="gray">
          Docs
        </Link>,
      );
      expect(flat(getByTestId('link')).color).toBe('#8E8E93');
    });

    it('should use the iOS dark blue', () => {
      const { getByTestId } = render(<Link design="ios">Docs</Link>, { themeProps: { mode: 'dark' } });

      expect(flat(getByTestId('link')).color).toBe('#0A84FF');
    });

    it('should resolve the design from the ThemeProvider and let the prop win', () => {
      const { getByTestId } = render(
        <>
          <Link testID="themed">Docs</Link>
          <Link testID="material" design="material">
            Docs
          </Link>
        </>,
        { themeProps: { design: 'ios' } },
      );

      expect(flat(getByTestId('themed')).color).toBe('#007AFF');
      expect(flat(getByTestId('material')).color).toBe(primary[500]);
    });
  });
});
