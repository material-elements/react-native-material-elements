import React from 'react';
import { I18nManager, Modal, PanResponder, StyleSheet, Text as RNText, View } from 'react-native';
import { Drawer } from '../src';
import { act, fireEvent, render } from './test-utils';

const setRTL = (isRTL: boolean) => Object.defineProperty(I18nManager, 'isRTL', { get: () => isRTL, configurable: true });
const flatten = (style: unknown) => StyleSheet.flatten(style as any) ?? {};

// Window width of the jest environment is 750
describe('Drawer', () => {
  let panConfig: any;

  const settleAnimations = () =>
    act(() => {
      jest.runAllTimers();
    });

  const swipe = (dx: number, vx = 0) =>
    act(() => {
      panConfig.onPanResponderGrant({}, {});
      panConfig.onPanResponderMove({}, { dx });
      panConfig.onPanResponderRelease({}, { dx, vx });
    });

  beforeEach(() => {
    jest.useFakeTimers();
    const create = PanResponder.create;
    jest.spyOn(PanResponder, 'create').mockImplementation(config => {
      panConfig = config;
      return create(config);
    });
  });

  afterEach(() => {
    setRTL(false);
    jest.restoreAllMocks();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  describe('temporary variant', () => {
    it('should render nothing while closed', () => {
      const { queryByTestId } = render(<Drawer open={false} />);
      expect(queryByTestId('drawer')).toBeNull();
    });

    it('should render the children when open', () => {
      const { getByText, getByTestId } = render(
        <Drawer open testID="nav">
          <RNText>Inbox</RNText>
        </Drawer>,
      );

      expect(getByText('Inbox')).toBeTruthy();
      expect(getByTestId('nav-root').props.accessibilityViewIsModal).toBe(true);
    });

    it('should unmount after the exit animation and mount again when reopened', () => {
      const { rerender, queryByTestId } = render(<Drawer open />);
      settleAnimations();

      rerender(<Drawer open={false} />);
      settleAnimations();
      expect(queryByTestId('drawer')).toBeNull();

      rerender(<Drawer open />);
      settleAnimations();
      expect(queryByTestId('drawer')).toBeTruthy();
    });

    describe('dismissal', () => {
      it('should call onClose when the backdrop is pressed', () => {
        const onClose = jest.fn();
        const { getByTestId } = render(<Drawer open onClose={onClose} />);

        fireEvent.press(getByTestId('drawer-backdrop'));

        expect(onClose).toHaveBeenCalledTimes(1);
      });

      it('should ignore the backdrop when dismissOnBackdropPress is false', () => {
        const onClose = jest.fn();
        const { getByTestId } = render(<Drawer open onClose={onClose} dismissOnBackdropPress={false} />);

        fireEvent.press(getByTestId('drawer-backdrop'));

        expect(onClose).not.toHaveBeenCalled();
      });

      it('should call onClose on the hardware back button and the accessibility escape gesture', () => {
        const onClose = jest.fn();
        const { UNSAFE_getByType, getByTestId } = render(<Drawer open onClose={onClose} />);

        act(() => UNSAFE_getByType(Modal).props.onRequestClose());
        act(() => getByTestId('drawer-root').props.onAccessibilityEscape());

        expect(onClose).toHaveBeenCalledTimes(2);
      });

      it('should not throw without onClose', () => {
        const { getByTestId } = render(<Drawer open />);
        expect(() => fireEvent.press(getByTestId('drawer-backdrop'))).not.toThrow();
      });
    });

    describe('swipe to close', () => {
      it('should close when swiped past the middle towards the left edge', () => {
        const onClose = jest.fn();
        render(<Drawer open onClose={onClose} width={300} />);
        settleAnimations();

        swipe(-200);

        expect(onClose).toHaveBeenCalledTimes(1);
      });

      it('should close on a fast flick', () => {
        const onClose = jest.fn();
        render(<Drawer open onClose={onClose} width={300} />);
        settleAnimations();

        swipe(-30, -2);

        expect(onClose).toHaveBeenCalledTimes(1);
      });

      it('should spring back when the swipe is short', () => {
        const onClose = jest.fn();
        const { queryByTestId } = render(<Drawer open onClose={onClose} width={300} />);
        settleAnimations();

        swipe(-50);
        settleAnimations();

        expect(onClose).not.toHaveBeenCalled();
        expect(queryByTestId('drawer')).toBeTruthy();
      });

      it('should close in the opposite direction for a right anchored drawer', () => {
        const onClose = jest.fn();
        render(<Drawer open anchor="right" onClose={onClose} width={300} />);
        settleAnimations();

        swipe(-200);
        expect(onClose).not.toHaveBeenCalled();

        swipe(200);
        expect(onClose).toHaveBeenCalledTimes(1);
      });

      it('should snap back when the parent keeps the drawer open and hide when it closes', () => {
        const { rerender, queryByTestId } = render(<Drawer open width={300} />);
        settleAnimations();

        swipe(-200);
        settleAnimations();
        expect(queryByTestId('drawer')).toBeTruthy();

        rerender(<Drawer open={false} width={300} />);
        settleAnimations();
        expect(queryByTestId('drawer')).toBeNull();
      });

      it('should settle when the gesture is terminated', () => {
        const onClose = jest.fn();
        render(<Drawer open onClose={onClose} width={300} />);
        settleAnimations();

        act(() => {
          panConfig.onPanResponderGrant({}, {});
          panConfig.onPanResponderTerminate({}, { dx: -290 });
        });

        expect(onClose).toHaveBeenCalledTimes(1);
      });

      it('should only claim horizontal drags towards the edge of the anchor', () => {
        const left = render(<Drawer open />);
        expect(panConfig.onMoveShouldSetPanResponder({}, { dx: -20, dy: 2 })).toBe(true);
        expect(panConfig.onMoveShouldSetPanResponder({}, { dx: 20, dy: 2 })).toBe(false);
        expect(panConfig.onMoveShouldSetPanResponder({}, { dx: -2, dy: 0 })).toBe(false);
        expect(panConfig.onMoveShouldSetPanResponder({}, { dx: -20, dy: 40 })).toBe(false);
        left.unmount();

        render(<Drawer open anchor="right" />);
        expect(panConfig.onMoveShouldSetPanResponder({}, { dx: 20, dy: 2 })).toBe(true);
        expect(panConfig.onMoveShouldSetPanResponder({}, { dx: -20, dy: 2 })).toBe(false);
      });

      it('should not claim drags when swipeToClose is false', () => {
        render(<Drawer open swipeToClose={false} />);
        expect(panConfig.onMoveShouldSetPanResponder({}, { dx: -20, dy: 2 })).toBe(false);
      });

      it('should keep the drawer within its bounds while dragging', () => {
        render(<Drawer open width={300} />);

        expect(() =>
          act(() => {
            panConfig.onPanResponderGrant({}, {});
            panConfig.onPanResponderMove({}, { dx: -5000 });
            panConfig.onPanResponderMove({}, { dx: 5000 });
          }),
        ).not.toThrow();
      });
    });

    describe('anchor and width', () => {
      it('should attach to the left or the right edge', () => {
        const left = render(<Drawer open />);
        expect(flatten(left.getByTestId('drawer-root').props.style)).toMatchObject({
          flexDirection: 'row',
          justifyContent: 'flex-start',
        });
        expect(flatten(left.getByTestId('drawer').props.style)).toMatchObject({
          borderTopEndRadius: 16,
          borderBottomEndRadius: 16,
        });
        left.unmount();

        const right = render(<Drawer open anchor="right" />);
        expect(flatten(right.getByTestId('drawer-root').props.style)).toMatchObject({ justifyContent: 'flex-end' });
        expect(flatten(right.getByTestId('drawer').props.style)).toMatchObject({
          borderTopStartRadius: 16,
          borderBottomStartRadius: 16,
        });
      });

      it.each([
        [200, 200],
        ['50%', 375],
        [undefined, 300],
        [0, 300],
        [-5, 300],
        ['abc' as any, 300],
        [5000, 750],
        ['200%', 750],
      ])('should resolve the width %p to %p px', (width, expected) => {
        const { getByTestId } = render(<Drawer open width={width as any} />);
        expect(flatten(getByTestId('drawer-wrapper').props.style).width).toBe(expected);
      });
    });
  });

  describe('persistent variant', () => {
    it('should render in the layout without a modal or backdrop', () => {
      const { UNSAFE_queryByType, queryByTestId, getByText } = render(
        <Drawer open variant="persistent">
          <RNText>Menu</RNText>
        </Drawer>,
      );
      settleAnimations();

      expect(UNSAFE_queryByType(Modal)).toBeNull();
      expect(queryByTestId('drawer-backdrop')).toBeNull();
      expect(getByText('Menu')).toBeTruthy();
    });

    it('should open and close with an animated width', () => {
      const { rerender, queryByTestId, getByTestId } = render(<Drawer open={false} variant="persistent" width={240} />);
      expect(queryByTestId('drawer')).toBeNull();

      rerender(<Drawer open variant="persistent" width={240} />);
      settleAnimations();
      expect(getByTestId('drawer')).toBeTruthy();
      expect(flatten(getByTestId('drawer').props.style).width).toBe(240);

      rerender(<Drawer open={false} variant="persistent" width={240} />);
      settleAnimations();
      expect(queryByTestId('drawer')).toBeNull();
    });

    it('should not elevate the panel', () => {
      const { getByTestId } = render(<Drawer open variant="persistent" />);
      expect(flatten(getByTestId('drawer').props.style).elevation).toBeUndefined();
    });

    it('should switch between variants', () => {
      const { rerender, UNSAFE_queryByType } = render(<Drawer open />);
      expect(UNSAFE_queryByType(Modal)).toBeTruthy();

      rerender(<Drawer open variant="persistent" />);
      expect(UNSAFE_queryByType(Modal)).toBeNull();
    });
  });

  describe('rtl', () => {
    it('should mirror the swipe direction of the start anchored drawer', () => {
      setRTL(true);
      const onClose = jest.fn();
      render(<Drawer open onClose={onClose} width={300} />);
      settleAnimations();

      swipe(-200);
      expect(onClose).not.toHaveBeenCalled();

      swipe(200);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('should slide in from the mirrored side', () => {
      setRTL(true);
      const { getByTestId } = render(<Drawer open width={300} />);
      const { transform } = flatten(getByTestId('drawer-wrapper').props.style);

      expect(transform[0].translateX).toBe(300);
    });

    it('should slide in from the start edge in LTR', () => {
      const { getByTestId } = render(<Drawer open width={300} />);
      const { transform } = flatten(getByTestId('drawer-wrapper').props.style);

      expect(transform[0].translateX).toBe(-300);
    });
  });

  it('should be a modal dialog', () => {
    const { getByTestId } = render(<Drawer open />);

    expect(getByTestId('drawer').props.role).toBe('dialog');
    expect(getByTestId('drawer-root').props.accessibilityViewIsModal).toBe(true);
  });

  describe('design', () => {
    it('should render the Material drawer by default', () => {
      const { getByTestId } = render(<Drawer open />);
      expect(flatten(getByTestId('drawer').props.style)).toMatchObject({
        backgroundColor: '#FAFAFA',
        borderTopEndRadius: 16,
        elevation: 1,
      });
    });

    it('should render the iOS sidebar with a hairline edge and the grouped background', () => {
      const left = render(<Drawer open design="ios" />);
      const leftStyle = flatten(left.getByTestId('drawer').props.style);
      expect(leftStyle).toMatchObject({ backgroundColor: '#F2F2F7', borderEndWidth: StyleSheet.hairlineWidth });
      expect(leftStyle.borderTopEndRadius).toBeUndefined();
      expect(leftStyle.elevation).toBeUndefined();
      left.unmount();

      const right = render(<Drawer open design="ios" anchor="right" />);
      expect(flatten(right.getByTestId('drawer').props.style)).toMatchObject({ borderStartWidth: StyleSheet.hairlineWidth });
    });

    it('should use the ThemeProvider design and let the prop win', () => {
      const provider = render(<Drawer open />, { themeProps: { design: 'ios' } });
      expect(flatten(provider.getByTestId('drawer').props.style).backgroundColor).toBe('#F2F2F7');
      provider.unmount();

      const override = render(<Drawer open design="material" />, { themeProps: { design: 'ios' } });
      expect(flatten(override.getByTestId('drawer').props.style).backgroundColor).toBe('#FAFAFA');
    });

    it('should use the dark iOS grouped background in dark mode', () => {
      const { getByTestId } = render(<Drawer open design="ios" />, { themeProps: { mode: 'dark' } });
      expect(flatten(getByTestId('drawer').props.style).backgroundColor).toBe('#000000');
    });

    it.each(['v1', 'v2', 'v3', 'v4', 'v5'] as const)('should render the theme version %s in light and dark mode', version => {
      (['light', 'dark'] as const).forEach(mode => {
        (['temporary', 'persistent'] as const).forEach(variant => {
          const view = render(<Drawer open variant={variant} />, { themeProps: { themeVersion: version, mode } });
          expect(view.getByTestId('drawer')).toBeTruthy();
          view.unmount();
        });
      });
    });
  });

  describe('styling', () => {
    it.each(['temporary', 'persistent'] as const)(
      'should apply style, sx, extra view props and the ref to the %s panel',
      variant => {
        const ref = React.createRef<View>();
        const { getByTestId } = render(
          <Drawer open ref={ref} variant={variant} style={{ marginTop: 3 }} sx={{ p: 4 }} accessibilityLabel="Navigation" />,
        );

        const panel = getByTestId('drawer');
        expect(flatten(panel.props.style)).toMatchObject({ marginTop: 3, padding: 4 });
        expect(panel.props.accessibilityLabel).toBe('Navigation');
        expect(ref.current).toBeTruthy();
      },
    );
  });
});
