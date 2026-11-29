import React from 'react';
import { StyleSheet, Text as RnText, View } from 'react-native';
import { Fab, gray, primary, red, yellow } from '../src';
import { act, fireEvent, render } from './test-utils';

const flat = (element: { props: { style?: unknown } }) => StyleSheet.flatten(element.props.style as never) as Record<string, any>;

describe('Fab Component', () => {
  const icon = <RnText>plus</RnText>;

  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    act(() => {
      jest.runAllTimers();
    });
    jest.useRealTimers();
  });

  it('should render an accessible button with the icon', () => {
    const { getByTestId, getByText } = render(<Fab icon={icon} accessibilityLabel="Add item" />);

    expect(getByText('plus')).toBeTruthy();
    expect(getByTestId('fab').props.accessibilityRole).toBe('button');
    expect(getByTestId('fab').props.accessibilityLabel).toBe('Add item');
    expect(getByTestId('fab').props.accessibilityState).toEqual({ disabled: false });
  });

  it('should forward the ref to the positioning view', () => {
    const ref = React.createRef<View>();
    render(<Fab ref={ref} icon={icon} />);

    expect(ref.current).toBeInstanceOf(View);
  });

  it('should call onPress and ignore presses when disabled', () => {
    const onPress = jest.fn();
    const { getByTestId, rerender } = render(<Fab icon={icon} onPress={onPress} />);

    fireEvent.press(getByTestId('fab'), { nativeEvent: {} });
    expect(onPress).toHaveBeenCalledTimes(1);

    rerender(<Fab icon={icon} onPress={onPress} disabled />);
    fireEvent.press(getByTestId('fab'), { nativeEvent: {} });
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(getByTestId('fab').props.accessibilityState).toEqual({ disabled: true });
  });

  it('should use a custom testID', () => {
    const { getByTestId } = render(<Fab testID="add" icon={icon} />);

    expect(getByTestId('add')).toBeTruthy();
    expect(getByTestId('add-container')).toBeTruthy();
  });

  describe('icon and label', () => {
    it('should pass the content color to an icon function', () => {
      const iconFn = jest.fn(({ color }: { color: string }) => <RnText>{color}</RnText>);
      const { getByText, rerender } = render(<Fab icon={iconFn} />);

      expect(iconFn).toHaveBeenCalledWith({ color: gray[50] });
      expect(getByText(gray[50])).toBeTruthy();

      rerender(<Fab icon={iconFn} contentColor="#123456" />);
      expect(getByText('#123456')).toBeTruthy();
    });

    it('should render the extended button with the label and use it as accessibility label', () => {
      const { getByTestId, getByText } = render(<Fab icon={icon} label="Compose" />);

      expect(getByText('Compose')).toBeTruthy();
      expect(getByTestId('fab').props.accessibilityLabel).toBe('Compose');
      expect(flat(getByTestId('fab'))).toEqual(expect.objectContaining({ height: 56, minWidth: 56 }));
      expect(flat(getByText('Compose')).marginLeft).toBe(8);
      expect(flat(getByTestId('fab')).paddingHorizontal).toBe(16);
    });

    it('should render a label without an icon and apply labelStyle', () => {
      const { getByText } = render(<Fab label="Create" labelStyle={{ letterSpacing: 2 }} />);

      expect(flat(getByText('Create')).marginLeft).toBeUndefined();
      expect(flat(getByText('Create')).letterSpacing).toBe(2);
    });
  });

  describe('size', () => {
    it.each([
      ['small', 40, 12, 12],
      ['medium', 56, 16, 16],
      ['large', 96, 28, 24],
    ] as const)('should size the %s Material button', (size, dimension, radius, extendedPadding) => {
      const { getByTestId, rerender } = render(<Fab icon={icon} size={size} />);

      expect(flat(getByTestId('fab-surface')).borderRadius).toBe(radius);
      expect(flat(getByTestId('fab'))).toEqual(
        expect.objectContaining({ width: dimension, height: dimension, overflow: 'hidden' }),
      );

      rerender(<Fab icon={icon} label="Add" size={size} />);
      expect(flat(getByTestId('fab')).paddingHorizontal).toBe(extendedPadding);
    });

    it.each([
      ['small', 44],
      ['medium', 56],
      ['large', 72],
    ] as const)('should size the %s iOS button as a circle', (size, dimension) => {
      const { getByTestId } = render(<Fab icon={icon} size={size} design="ios" />);

      expect(flat(getByTestId('fab-surface')).borderRadius).toBe(dimension / 2);
      expect(flat(getByTestId('fab'))).toEqual(expect.objectContaining({ width: dimension, height: dimension }));
    });

    it('should render the iOS extended button as a pill', () => {
      const { getByTestId } = render(<Fab icon={icon} label="Add" design="ios" />);

      expect(flat(getByTestId('fab-surface')).borderRadius).toBe(25);
      expect(flat(getByTestId('fab')).height).toBe(50);
    });
  });

  describe('position', () => {
    it('should float at the bottom right by default', () => {
      const { getByTestId } = render(<Fab icon={icon} />);

      expect(flat(getByTestId('fab-container'))).toEqual(
        expect.objectContaining({ position: 'absolute', bottom: 16, right: 16 }),
      );
      expect(getByTestId('fab-container').props.pointerEvents).toBe('box-none');
    });

    it('should support bottomLeft, bottomCenter and a custom offset', () => {
      const { getByTestId, rerender } = render(<Fab icon={icon} position="bottomLeft" offset={24} />);
      expect(flat(getByTestId('fab-container'))).toEqual(expect.objectContaining({ position: 'absolute', bottom: 24, left: 24 }));

      rerender(<Fab icon={icon} position="bottomCenter" />);
      expect(flat(getByTestId('fab-container'))).toEqual(
        expect.objectContaining({ position: 'absolute', bottom: 16, left: 0, right: 0, alignItems: 'center' }),
      );
    });

    it('should stay in the layout flow with position none', () => {
      const { getByTestId } = render(<Fab icon={icon} position="none" />);

      expect(flat(getByTestId('fab-container')).position).toBeUndefined();
      expect(flat(getByTestId('fab-container')).alignSelf).toBe('flex-start');
    });
  });

  describe('colors', () => {
    it('should use the theme primary color by default', () => {
      const { getByTestId } = render(<Fab icon={icon} />);

      expect(flat(getByTestId('fab-surface')).backgroundColor).toBe(primary[500]);
    });

    it('should support the color variants and use a dark content on light ones', () => {
      const { getByTestId, getByText, rerender } = render(<Fab color="error" icon={() => <RnText>x</RnText>} label="Delete" />);
      expect(flat(getByTestId('fab-surface')).backgroundColor).toBe(red[500]);
      expect(flat(getByText('Delete')).color).toBe(gray[50]);

      rerender(<Fab color="warning" label="Delete" />);
      expect(flat(getByTestId('fab-surface')).backgroundColor).toBe(yellow[500]);
      expect(flat(getByText('Delete')).color).toBe(gray[800]);
    });

    it('should let backgroundColor and contentColor win', () => {
      const { getByTestId, getByText } = render(
        <Fab color="error" backgroundColor="#abcdef" contentColor="#fedcba" label="Go" />,
      );

      expect(flat(getByTestId('fab-surface')).backgroundColor).toBe('#abcdef');
      expect(flat(getByText('Go')).color).toBe('#fedcba');
    });

    it.each(['v1', 'v2', 'v3', 'v4', 'v5'] as const)('should render in dark mode with theme version %s', themeVersion => {
      const { getByTestId } = render(<Fab icon={icon} label="Add" />, { themeProps: { themeVersion, mode: 'dark' } });

      expect(flat(getByTestId('fab-surface')).backgroundColor).toBeTruthy();
    });
  });

  describe('styling', () => {
    it('should apply style, sx and buttonStyle', () => {
      const { getByTestId } = render(<Fab icon={icon} style={{ bottom: 80 }} sx={{ m: 4 }} buttonStyle={{ borderWidth: 2 }} />);

      expect(flat(getByTestId('fab-container'))).toEqual(expect.objectContaining({ bottom: 80, margin: 4 }));
      expect(flat(getByTestId('fab')).borderWidth).toBe(2);
    });
  });

  describe('design', () => {
    it('should render the Material elevated rounded square with a ripple', () => {
      const { getByTestId } = render(<Fab icon={icon} />);
      const surface = flat(getByTestId('fab-surface'));

      expect(surface).toEqual(expect.objectContaining({ elevation: 6, borderRadius: 16 }));
    });

    it('should render the Material disabled state without elevation', () => {
      const { getByTestId } = render(<Fab icon={icon} disabled />);

      expect(flat(getByTestId('fab-surface'))).toEqual(expect.objectContaining({ elevation: 0, opacity: 0.38 }));
    });

    it('should render the iOS look: systemBlue, soft shadow and no elevation', () => {
      const { getByTestId, getByText } = render(<Fab icon={icon} label="Add" design="ios" />);
      const surface = flat(getByTestId('fab-surface'));

      expect(surface).toEqual(expect.objectContaining({ backgroundColor: '#007AFF', elevation: 0 }));
      expect(surface.shadowOpacity).toBeGreaterThan(0);
      expect(flat(getByText('Add'))).toEqual(expect.objectContaining({ color: '#FFFFFF', fontSize: 17, fontWeight: '600' }));
    });

    it('should map the iOS variants on the iOS colors', () => {
      const { getByTestId, rerender } = render(<Fab icon={icon} design="ios" color="success" />);
      expect(flat(getByTestId('fab-surface')).backgroundColor).toBe('#34C759');

      rerender(<Fab icon={icon} design="ios" color="lightGray" label="Add" />);
      expect(flat(getByTestId('fab-surface')).backgroundColor).toBe('#E5E5EA');
    });

    it('should use the iOS dark colors and dim a disabled button without shadow', () => {
      const { getByTestId } = render(<Fab icon={icon} design="ios" disabled />, { themeProps: { mode: 'dark' } });
      const surface = flat(getByTestId('fab-surface'));

      expect(surface).toEqual(expect.objectContaining({ backgroundColor: '#0A84FF', opacity: 0.4, shadowOpacity: 0 }));
    });

    it('should use opacity press feedback instead of a ripple in iOS design', () => {
      const { getByTestId } = render(<Fab icon={icon} design="ios" onPress={jest.fn()} />);

      fireEvent(getByTestId('fab'), 'responderGrant', { nativeEvent: {}, persist: jest.fn() });
      act(() => {
        jest.advanceTimersByTime(200);
      });

      expect(flat(getByTestId('fab')).opacity).toBe(0.3);
    });

    it('should resolve the design from the ThemeProvider and let the prop win', () => {
      const { getByTestId } = render(
        <>
          <Fab testID="themed" icon={icon} />
          <Fab testID="material" design="material" icon={icon} />
        </>,
        { themeProps: { design: 'ios' } },
      );

      expect(flat(getByTestId('themed-surface')).borderRadius).toBe(28);
      expect(flat(getByTestId('material-surface')).borderRadius).toBe(16);
    });
  });
});
