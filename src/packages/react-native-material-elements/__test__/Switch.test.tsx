import React from 'react';
import { I18nManager, StyleSheet, View } from 'react-native';
import {
  getSwitchSizes,
  Switch,
  SWITCH_CONTAINER_ANDROID_MODE_HEIGHT_LARGE,
  SWITCH_CONTAINER_ANDROID_MODE_HEIGHT_MEDIUM,
  SWITCH_CONTAINER_ANDROID_MODE_HEIGHT_SMALL,
  SWITCH_CONTAINER_ANDROID_MODE_WIDTH_LARGE,
  SWITCH_CONTAINER_ANDROID_MODE_WIDTH_MEDIUM,
  SWITCH_CONTAINER_ANDROID_MODE_WIDTH_SMALL,
  SWITCH_CONTAINER_HEIGHT_LARGE,
  SWITCH_CONTAINER_HEIGHT_MEDIUM,
  SWITCH_CONTAINER_HEIGHT_SMALL,
  SWITCH_CONTAINER_WIDTH_LARGE,
  SWITCH_CONTAINER_WIDTH_MEDIUM,
  SWITCH_CONTAINER_WIDTH_SMALL,
  SWITCH_THUMB_HEIGHT_LARGE,
  SWITCH_THUMB_HEIGHT_MEDIUM,
  SWITCH_THUMB_HEIGHT_SMALL,
  SWITCH_THUMB_WIDTH_LARGE,
  SWITCH_THUMB_WIDTH_MEDIUM,
  SWITCH_THUMB_WIDTH_SMALL,
} from '../src';
import { fireEvent, act, render } from './test-utils';

const setRTL = (isRTL: boolean) => {
  Object.defineProperty(I18nManager, 'isRTL', { configurable: true, get: () => isRTL });
};

describe('Switch accessibility', () => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => {
    act(() => jest.runOnlyPendingTimers());
    jest.useRealTimers();
    setRTL(false);
  });

  it('should expose the switch role and checked state', () => {
    const { getByRole } = render(<Switch isActive />);

    expect(getByRole('switch').props.accessibilityState).toEqual(expect.objectContaining({ checked: true, disabled: false }));
  });

  it('should expose the disabled state and let consumer props win', () => {
    const { getByRole } = render(<Switch disabled accessibilityLabel="Wi-Fi" accessibilityState={{ busy: true }} />);

    const toggle = getByRole('switch', { name: 'Wi-Fi' });
    expect(toggle.props.accessibilityState).toEqual(expect.objectContaining({ checked: false, disabled: true, busy: true }));
  });

  it('should grow the touch target to 44x44 once laid out', () => {
    const { getByRole } = render(<Switch containerTestID="container" />);

    fireEvent(getByRole('switch'), 'layout', { nativeEvent: { layout: { width: 51, height: 31, x: 0, y: 0 } } });

    expect(getByRole('switch').props.hitSlop).toEqual({ top: 7, bottom: 7, left: 0, right: 0 });
  });

  it.each([
    [false, -4],
    [true, 4],
  ])('should translate the android thumb according to RTL (isRTL: %s)', (isRTL, expected) => {
    setRTL(isRTL);
    const { getByTestId } = render(<Switch type="android" thumbTestID="thumb" />);

    const { transform } = StyleSheet.flatten(getByTestId('thumb').props.style);
    expect(transform).toEqual(expect.arrayContaining([expect.objectContaining({ translateX: expected })]));
  });
});

describe('Switch Component', () => {
  const switchMockTestId = 'switch-test-id';

  const mockRef = React.createRef<View>();

  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  it('should match the snapshot with default props', () => {
    const { toJSON } = render(<Switch />);
    expect(toJSON()).toMatchSnapshot();
  });

  it('should forward ref correctly', () => {
    render(<Switch ref={mockRef} />);
    expect(mockRef.current).toBeDefined();
    expect(mockRef.current).toBeInstanceOf(View);
  });

  it('should render with default props', () => {
    const { getByTestId } = render(<Switch testID={switchMockTestId} />);
    const switchComponent = getByTestId(switchMockTestId);
    expect(switchComponent).toBeTruthy();
  });

  it('should call onToggle when switch is toggled', () => {
    const onToggleMock = jest.fn();
    const { getByTestId } = render(<Switch testID={switchMockTestId} onToggle={onToggleMock} />);

    const switchComponent = getByTestId(switchMockTestId);
    fireEvent.press(switchComponent);

    expect(onToggleMock).toHaveBeenCalledTimes(1);
  });

  it('should apply the correct size for the (large) switch', () => {
    const { getByTestId } = render(<Switch testID={switchMockTestId} size="large" />);

    const switchComponent = getByTestId(switchMockTestId);
    expect(switchComponent.props.style.width).toBe(SWITCH_CONTAINER_WIDTH_LARGE);
    expect(switchComponent.props.style.height).toBe(SWITCH_CONTAINER_HEIGHT_LARGE);
  });

  it('should apply the correct size for the (medium) switch', () => {
    const { getByTestId } = render(<Switch testID={switchMockTestId} size="medium" />);

    const switchComponent = getByTestId(switchMockTestId);
    expect(switchComponent.props.style.width).toBe(SWITCH_CONTAINER_WIDTH_MEDIUM);
    expect(switchComponent.props.style.height).toBe(SWITCH_CONTAINER_HEIGHT_MEDIUM);
  });

  it('should apply the correct size for the (small) switch', () => {
    const { getByTestId } = render(<Switch testID={switchMockTestId} size="small" />);

    const switchComponent = getByTestId(switchMockTestId);
    expect(switchComponent.props.style.width).toBe(SWITCH_CONTAINER_WIDTH_SMALL);
    expect(switchComponent.props.style.height).toBe(SWITCH_CONTAINER_HEIGHT_SMALL);
  });
});

describe('getSwitchSizes', () => {
  const sizes = ['small', 'medium', 'large'] as const;
  const types = ['ios', 'android'] as const;

  sizes.forEach(size => {
    types.forEach(type => {
      it(`returns correct styles for size=${size} and type=${type}`, () => {
        const { thumbStyles, thumbContainerStyles } = getSwitchSizes({ size, type });

        // check thumb styles
        if (size === 'small') {
          expect(thumbStyles.width).toBe(SWITCH_THUMB_WIDTH_SMALL);
          expect(thumbStyles.height).toBe(SWITCH_THUMB_HEIGHT_SMALL);
        }
        if (size === 'medium') {
          expect(thumbStyles.width).toBe(SWITCH_THUMB_WIDTH_MEDIUM);
          expect(thumbStyles.height).toBe(SWITCH_THUMB_HEIGHT_MEDIUM);
        }
        if (size === 'large') {
          expect(thumbStyles.width).toBe(SWITCH_THUMB_WIDTH_LARGE);
          expect(thumbStyles.height).toBe(SWITCH_THUMB_HEIGHT_LARGE);
        }

        // check container styles
        if (size === 'small') {
          expect(thumbContainerStyles.width).toBe(
            type === 'android' ? SWITCH_CONTAINER_ANDROID_MODE_WIDTH_SMALL : SWITCH_CONTAINER_WIDTH_SMALL,
          );
          expect(thumbContainerStyles.height).toBe(
            type === 'android' ? SWITCH_CONTAINER_ANDROID_MODE_HEIGHT_SMALL : SWITCH_CONTAINER_HEIGHT_SMALL,
          );
        }
        if (size === 'medium') {
          expect(thumbContainerStyles.width).toBe(
            type === 'android' ? SWITCH_CONTAINER_ANDROID_MODE_WIDTH_MEDIUM : SWITCH_CONTAINER_WIDTH_MEDIUM,
          );
          expect(thumbContainerStyles.height).toBe(
            type === 'android' ? SWITCH_CONTAINER_ANDROID_MODE_HEIGHT_MEDIUM : SWITCH_CONTAINER_HEIGHT_MEDIUM,
          );
        }
        if (size === 'large') {
          expect(thumbContainerStyles.width).toBe(
            type === 'android' ? SWITCH_CONTAINER_ANDROID_MODE_WIDTH_LARGE : SWITCH_CONTAINER_WIDTH_LARGE,
          );
          expect(thumbContainerStyles.height).toBe(
            type === 'android' ? SWITCH_CONTAINER_ANDROID_MODE_HEIGHT_LARGE : SWITCH_CONTAINER_HEIGHT_LARGE,
          );
        }
      });
    });
  });

  describe('ios design', () => {
    it('should render the native 51x31 switch with a shadowed white thumb', () => {
      const { getByTestId } = render(<Switch design="ios" containerTestID="container" thumbTestID="thumb" />);
      const container = getByTestId('container');
      const thumb = getByTestId('thumb');

      expect(container.props.style).toEqual(expect.objectContaining({ width: 51, height: 31 }));
      expect(thumb.props.style).toEqual(
        expect.objectContaining({ width: 27, height: 27, backgroundColor: '#FFF', elevation: 0 }),
      );
      expect(thumb.props.style.shadowOpacity).toBeGreaterThan(0);
    });

    it('should use the iOS green when active and the custom colors on top', () => {
      const { getByTestId, rerender } = render(<Switch design="ios" isActive containerTestID="container" />);
      act(() => {
        jest.advanceTimersByTime(500);
      });
      expect(getByTestId('container').props.style.backgroundColor).toBe('rgba(52, 199, 89, 1)');

      rerender(<Switch design="ios" isActive wrapperActiveBgColor="red" containerTestID="container" />);
      act(() => {
        jest.advanceTimersByTime(500);
      });
      expect(getByTestId('container').props.style.backgroundColor).toBe('rgba(255, 0, 0, 1)');
    });

    it('should dim the switch when disabled', () => {
      const { getByTestId } = render(<Switch design="ios" disabled containerTestID="container" />);
      expect(getByTestId('container').props.style.opacity).toBe(0.4);
    });

    it('should resolve the design from the ThemeProvider and let the prop win', () => {
      const { getByTestId } = render(
        <>
          <Switch containerTestID="themed" />
          <Switch design="material" containerTestID="material" />
        </>,
        { themeProps: { design: 'ios' } },
      );
      expect(getByTestId('themed').props.style.width).toBe(51);
      expect(getByTestId('material').props.style.width).toBe(SWITCH_CONTAINER_WIDTH_MEDIUM);
    });
  });
});
