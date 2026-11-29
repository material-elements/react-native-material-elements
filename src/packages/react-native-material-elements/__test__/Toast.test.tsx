import React from 'react';
import { AccessibilityInfo, DeviceEventEmitter, PanResponder, StyleSheet, Text as RNText } from 'react-native';
import { HIDE_TOAST_MESSAGE, SHOW_TOAST_MESSAGE, Toast, toast, ToastOptions } from '../src';
import { act, render } from './test-utils';

const flatten = (style: unknown) => StyleSheet.flatten(style as any) ?? {};

describe('Toast', () => {
  let handlers: Record<string, Array<(...args: any[]) => void>>;
  let panConfig: any;
  let removeSpy: jest.Mock;

  const advance = (ms: number) =>
    act(() => {
      jest.advanceTimersByTime(ms);
    });

  const show = (options: ToastOptions) => act(() => toast.show(options));

  beforeEach(() => {
    jest.useFakeTimers();
    handlers = {};
    removeSpy = jest.fn();
    // `DeviceEventEmitter.emit` is mocked by the jest setup, route it to the registered listeners
    jest.spyOn(DeviceEventEmitter, 'addListener').mockImplementation(((event: string, listener: (...args: any[]) => void) => {
      handlers[event] = [...(handlers[event] ?? []), listener];
      return {
        remove: () => {
          removeSpy();
          handlers[event] = handlers[event].filter(item => item !== listener);
        },
      };
    }) as any);
    (DeviceEventEmitter.emit as jest.Mock).mockImplementation((event: string, ...args: any[]) =>
      (handlers[event] ?? []).forEach(listener => listener(...args)),
    );
    const create = PanResponder.create;
    jest.spyOn(PanResponder, 'create').mockImplementation(config => {
      panConfig = config;
      return create(config);
    });
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  describe('imperative api', () => {
    it('should emit the show and hide events', () => {
      const options: ToastOptions = { message: 'Saved', type: 'success' };

      toast.show(options);
      toast.hide();

      expect(DeviceEventEmitter.emit).toHaveBeenNthCalledWith(1, SHOW_TOAST_MESSAGE, options);
      expect(DeviceEventEmitter.emit).toHaveBeenNthCalledWith(2, HIDE_TOAST_MESSAGE);
    });

    it.each(['info', 'success', 'warning', 'error'] as const)('should emit a %s toast with the shortcut', type => {
      toast[type]('Hello', { title: 'Title', duration: 10 });

      expect(DeviceEventEmitter.emit).toHaveBeenCalledWith(SHOW_TOAST_MESSAGE, {
        message: 'Hello',
        title: 'Title',
        duration: 10,
        type,
      });
    });

    it('should stop listening when unmounted', () => {
      const { unmount } = render(<Toast />);
      unmount();

      expect(removeSpy).toHaveBeenCalledTimes(2);
      expect(handlers[SHOW_TOAST_MESSAGE]).toEqual([]);
    });
  });

  describe('showing and hiding', () => {
    it('should render nothing until a toast is shown', () => {
      const { queryByTestId } = render(<Toast />);
      expect(queryByTestId('toast')).toBeNull();
    });

    it('should show the message, title and the default info icon', () => {
      const { getByText, getByTestId } = render(<Toast />);

      show({ message: 'Profile updated', title: 'Done' });

      expect(getByText('Profile updated')).toBeTruthy();
      expect(getByText('Done')).toBeTruthy();
      expect(getByText('i')).toBeTruthy();
      expect(getByTestId('toast').props.accessibilityRole).toBe('alert');
    });

    it.each([
      ['success', '✓'],
      ['warning', '!'],
      ['error', '✕'],
    ] as const)('should show the %s icon', (type, glyph) => {
      const { getByText } = render(<Toast />);

      show({ message: 'Message', type });

      expect(getByText(glyph)).toBeTruthy();
    });

    it('should render a custom icon or no icon', () => {
      const { getByText, queryByTestId } = render(<Toast />);

      show({ message: 'Custom', icon: <RNText>star</RNText> });
      expect(getByText('star')).toBeTruthy();
      expect(queryByTestId('toast-icon')).toBeNull();

      show({ message: 'Bare', icon: null });
      expect(queryByTestId('toast-icon')).toBeNull();
    });

    it('should hide itself after the default duration and call onHide once', () => {
      const onHide = jest.fn();
      const { queryByTestId } = render(<Toast />);

      show({ message: 'Auto', onHide });
      advance(2999);
      expect(queryByTestId('toast')).toBeTruthy();
      expect(onHide).not.toHaveBeenCalled();

      advance(1);
      expect(onHide).toHaveBeenCalledTimes(1);

      advance(1000);
      expect(queryByTestId('toast')).toBeNull();
      expect(onHide).toHaveBeenCalledTimes(1);
    });

    it('should use the duration of the Toast and let the toast option win', () => {
      const { queryByTestId } = render(<Toast duration={500} />);

      show({ message: 'Short' });
      advance(500);
      advance(1000);
      expect(queryByTestId('toast')).toBeNull();

      show({ message: 'Long', duration: 5000 });
      advance(4000);
      expect(queryByTestId('toast')).toBeTruthy();
      advance(2000);
      expect(queryByTestId('toast')).toBeNull();
    });

    it.each([0, -1, Infinity])('should keep the toast until it is hidden with duration %p', duration => {
      const { queryByTestId } = render(<Toast />);

      show({ message: 'Sticky', duration });
      advance(60000);

      expect(queryByTestId('toast')).toBeTruthy();
    });

    it('should hide with toast.hide() and ignore it when nothing is shown', () => {
      const onHide = jest.fn();
      const { queryByTestId } = render(<Toast />);

      expect(() => act(() => toast.hide())).not.toThrow();

      show({ message: 'Manual', duration: 0, onHide });
      act(() => toast.hide());
      advance(1000);

      expect(onHide).toHaveBeenCalledTimes(1);
      expect(queryByTestId('toast')).toBeNull();
    });

    it('should replace the current toast and notify its onHide', () => {
      const firstHide = jest.fn();
      const { getByText, queryByText } = render(<Toast />);

      show({ message: 'First', onHide: firstHide, duration: 0 });
      show({ message: 'Second', duration: 0 });

      expect(firstHide).toHaveBeenCalledTimes(1);
      expect(getByText('Second')).toBeTruthy();
      expect(queryByText('First')).toBeNull();
    });

    it('should keep a replacing toast when the previous one finishes hiding', () => {
      const { getByText } = render(<Toast />);

      show({ message: 'First', duration: 0 });
      act(() => toast.hide());
      show({ message: 'Second', duration: 0 });
      advance(1000);

      expect(getByText('Second')).toBeTruthy();
    });
  });

  describe('position', () => {
    const containerStyle = (view: ReturnType<typeof render>) => flatten(view.getByTestId('toast-container').props.style);

    it('should anchor to the bottom in the material design and to the top in the iOS design', () => {
      const material = render(<Toast />);
      show({ message: 'Material' });
      expect(containerStyle(material)).toMatchObject({ bottom: 32 });
      material.unmount();

      const ios = render(<Toast design="ios" />);
      show({ message: 'iOS' });
      expect(containerStyle(ios)).toMatchObject({ top: 54 });
    });

    it('should use the position prop, the toast position and extraSpace', () => {
      const view = render(<Toast position="top" extraSpace={10} />);

      show({ message: 'Top' });
      expect(containerStyle(view)).toMatchObject({ top: 64 });

      show({ message: 'Bottom', position: 'bottom' });
      expect(containerStyle(view)).toMatchObject({ bottom: 42 });
    });
  });

  describe('swipe to dismiss', () => {
    const swipe = (dy: number, vy = 0) =>
      act(() => {
        panConfig.onPanResponderGrant();
        panConfig.onPanResponderMove({}, { dy });
        panConfig.onPanResponderRelease({}, { dy, vy });
      });

    it('should hide when swiped towards the bottom edge', () => {
      const onHide = jest.fn();
      const { queryByTestId } = render(<Toast position="bottom" />);

      show({ message: 'Swipe', duration: 0, onHide });
      swipe(80);
      advance(1000);

      expect(onHide).toHaveBeenCalledTimes(1);
      expect(queryByTestId('toast')).toBeNull();
    });

    it('should hide when swiped up at the top edge or flicked fast', () => {
      const onHide = jest.fn();
      const view = render(<Toast position="top" />);

      show({ message: 'Up', duration: 0, onHide });
      swipe(-80);
      advance(1000);
      expect(onHide).toHaveBeenCalledTimes(1);

      show({ message: 'Flick', duration: 0, onHide });
      swipe(-5, -1);
      advance(1000);
      expect(onHide).toHaveBeenCalledTimes(2);
      expect(view.queryByTestId('toast')).toBeNull();
    });

    it('should spring back and restart the timer after a short swipe', () => {
      const { queryByTestId } = render(<Toast position="bottom" />);

      show({ message: 'Short swipe', duration: 1000 });
      swipe(10);
      advance(900);
      expect(queryByTestId('toast')).toBeTruthy();

      advance(2000);
      expect(queryByTestId('toast')).toBeNull();
    });

    it('should pause the timer while the toast is held', () => {
      const { queryByTestId } = render(<Toast />);

      show({ message: 'Held', duration: 1000 });
      act(() => panConfig.onPanResponderGrant());
      advance(5000);

      expect(queryByTestId('toast')).toBeTruthy();
    });

    it('should ignore movement away from the edge', () => {
      const { queryByTestId } = render(<Toast position="bottom" />);

      show({ message: 'Wrong way', duration: 0 });
      swipe(-100);
      advance(1000);

      expect(queryByTestId('toast')).toBeTruthy();
    });

    it('should only claim vertical drags when swiping is enabled', () => {
      render(<Toast />);
      show({ message: 'Claim', duration: 0 });

      expect(panConfig.onMoveShouldSetPanResponder({}, { dx: 0, dy: 30 })).toBe(true);
      expect(panConfig.onMoveShouldSetPanResponder({}, { dx: 40, dy: 10 })).toBe(false);
      expect(panConfig.onMoveShouldSetPanResponder({}, { dx: 0, dy: 2 })).toBe(false);
    });

    it('should not claim drags when swipeToDismiss is false or disabled per toast', () => {
      render(<Toast swipeToDismiss={false} />);
      show({ message: 'Locked', duration: 0 });
      expect(panConfig.onMoveShouldSetPanResponder({}, { dx: 0, dy: 30 })).toBe(false);

      show({ message: 'Unlocked', duration: 0, swipeToDismiss: true });
      expect(panConfig.onMoveShouldSetPanResponder({}, { dx: 0, dy: 30 })).toBe(true);
    });
  });

  describe('design', () => {
    it('should render the compact Material toast by default', () => {
      const { getByTestId } = render(<Toast />);
      show({ message: 'Material' });

      expect(flatten(getByTestId('toast').props.style)).toMatchObject({
        backgroundColor: '#212121',
        borderRadius: 8,
        elevation: 6,
      });
    });

    it('should render the translucent iOS banner with a soft shadow and no elevation', () => {
      const { getByTestId } = render(<Toast design="ios" />);
      show({ message: 'iOS', title: 'Title' });

      const style = flatten(getByTestId('toast').props.style);
      expect(style).toMatchObject({ backgroundColor: '#FFFFFFEB', borderRadius: 22, elevation: 0, shadowOpacity: 0.2 });
      expect(flatten(getByTestId('toast-title').props.style)).toMatchObject({ fontWeight: '600' });
    });

    it('should use the ThemeProvider design and let the prop win', () => {
      const provider = render(<Toast />, { themeProps: { design: 'ios' } });
      show({ message: 'Provider' });
      expect(flatten(provider.getByTestId('toast').props.style).borderRadius).toBe(22);
      provider.unmount();

      const override = render(<Toast design="material" />, { themeProps: { design: 'ios' } });
      show({ message: 'Prop' });
      expect(flatten(override.getByTestId('toast').props.style).borderRadius).toBe(8);
    });

    it('should use the dark iOS colors in dark mode', () => {
      const { getByTestId } = render(<Toast design="ios" />, { themeProps: { mode: 'dark' } });
      show({ message: 'Dark' });

      expect(flatten(getByTestId('toast').props.style).backgroundColor).toBe('#1C1C1EEB');
    });

    it.each(['v1', 'v2', 'v3', 'v4', 'v5'] as const)('should render the theme version %s in light and dark mode', version => {
      (['light', 'dark'] as const).forEach(mode => {
        (['material', 'ios'] as const).forEach(design => {
          const view = render(<Toast design={design} />, { themeProps: { themeVersion: version, mode } });
          show({ message: 'Theme', type: 'warning' });
          expect(view.getByTestId('toast')).toBeTruthy();
          view.unmount();
        });
      });
    });
  });

  describe('styling', () => {
    it('should apply style, sx and extra view props', () => {
      const { getByTestId } = render(
        <Toast style={{ marginTop: 3 }} sx={{ p: 4 }} testID="custom" accessibilityLabel="Notice" />,
      );
      show({ message: 'Styled' });

      const element = getByTestId('custom');
      expect(flatten(element.props.style)).toMatchObject({ marginTop: 3, padding: 4 });
      expect(element.props.accessibilityLabel).toBe('Notice');
    });
  });
});

describe('Toast accessibility', () => {
  let handlers: Record<string, Array<(...args: any[]) => void>>;

  beforeEach(() => {
    jest.useFakeTimers();
    handlers = {};
    // `DeviceEventEmitter.emit` is mocked by the jest setup, route it to the registered listeners
    jest.spyOn(DeviceEventEmitter, 'addListener').mockImplementation(((event: string, listener: (...args: any[]) => void) => {
      handlers[event] = [...(handlers[event] ?? []), listener];
      return { remove: () => (handlers[event] = handlers[event].filter(item => item !== listener)) };
    }) as any);
    (DeviceEventEmitter.emit as jest.Mock).mockImplementation((event: string, ...args: any[]) =>
      (handlers[event] ?? []).forEach(listener => listener(...args)),
    );
    (AccessibilityInfo.announceForAccessibility as jest.Mock).mockClear();
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it('should be an alert with a polite live region and announce the toast', () => {
    const { getByTestId } = render(<Toast />);

    act(() => toast.show({ title: 'Saved', message: 'Profile updated' }));

    expect(getByTestId('toast').props).toMatchObject({ accessibilityRole: 'alert', accessibilityLiveRegion: 'polite' });
    expect(AccessibilityInfo.announceForAccessibility).toHaveBeenCalledWith('Saved. Profile updated');
  });

  it('should not announce anything while no toast is shown', () => {
    render(<Toast />);

    expect(AccessibilityInfo.announceForAccessibility).not.toHaveBeenCalled();
  });
});
