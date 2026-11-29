import React, { createRef } from 'react';
import { StyleSheet, Text as RnText, View, AccessibilityInfo } from 'react-native';
import { Banner } from '../src';
import { act, fireEvent, render } from './test-utils';

const style = (element: any) => StyleSheet.flatten(element.props.style);

describe('Banner', () => {
  it('renders the title, the message and children', () => {
    const { getByText, getByTestId } = render(
      <Banner title="Heads up" message="Your plan expires soon">
        <RnText>Extra</RnText>
      </Banner>,
    );

    expect(getByText('Heads up')).toBeTruthy();
    expect(getByText('Your plan expires soon')).toBeTruthy();
    expect(getByText('Extra')).toBeTruthy();
    expect(getByTestId('banner-test-id').props.accessibilityRole).toBe('alert');
  });

  it('omits empty parts and the close button by default', () => {
    const { queryByTestId, queryByText } = render(<Banner message="Only message" />);
    expect(queryByText('Only message')).toBeTruthy();
    expect(queryByTestId('banner-test-id-close')).toBeNull();
    expect(queryByTestId('banner-test-id-action-0')).toBeNull();
  });

  it('forwards the ref and extra props', () => {
    const ref = createRef<View>();
    const { getByTestId } = render(<Banner ref={ref} testID="custom" message="m" accessibilityLabel="notice" />);
    expect(ref.current).toBeTruthy();
    expect(getByTestId('custom').props.accessibilityLabel).toBe('notice');
  });

  describe('type and icon', () => {
    it.each([
      ['info', 'i'],
      ['success', '✓'],
      ['warning', '!'],
      ['error', '✕'],
    ] as const)('shows the %s glyph by default', (type, glyph) => {
      const { getByTestId, getByText } = render(<Banner type={type} message="m" />);
      expect(getByText(glyph)).toBeTruthy();
      expect(getByTestId('banner-test-id-icon')).toBeTruthy();
    });

    it('uses a different tint for every type', () => {
      const colors = (['info', 'success', 'warning', 'error'] as const).map(type => {
        const view = render(<Banner type={type} message="m" />);
        const { backgroundColor } = style(view.getByTestId('banner-test-id'));
        view.unmount();
        return backgroundColor;
      });
      expect(new Set(colors).size).toBe(4);
    });

    it('renders a custom icon node or theme function and can hide the icon', () => {
      const custom = render(<Banner message="m" icon={<RnText>★</RnText>} />);
      expect(custom.getByText('★')).toBeTruthy();
      expect(custom.queryByTestId('banner-test-id-icon')).toBeNull();
      custom.unmount();

      const fn = jest.fn(() => <RnText>fn-icon</RnText>);
      const themed = render(<Banner message="m" icon={fn} />);
      expect(themed.getByText('fn-icon')).toBeTruthy();
      expect(fn).toHaveBeenCalledWith(expect.objectContaining({ gray: expect.anything() }));
      themed.unmount();

      const hidden = render(<Banner message="m" icon={false} />);
      expect(hidden.queryByTestId('banner-test-id-icon')).toBeNull();
    });
  });

  describe('actions', () => {
    it('renders the actions and calls onPress', () => {
      const retry = jest.fn();
      const learn = jest.fn();
      const { getByText, getByTestId } = render(
        <Banner
          message="m"
          actions={[
            { label: 'Retry', onPress: retry },
            { label: 'Learn more', onPress: learn, testID: 'learn' },
          ]}
        />,
      );

      fireEvent.press(getByText('Retry'));
      fireEvent.press(getByTestId('learn'));
      expect(retry).toHaveBeenCalledTimes(1);
      expect(learn).toHaveBeenCalledTimes(1);
      expect(getByTestId('banner-test-id-action-0')).toBeTruthy();
    });

    it('does not call a disabled action', () => {
      const onPress = jest.fn();
      const { getByTestId } = render(<Banner message="m" actions={[{ label: 'Nope', onPress, disabled: true }]} />);

      fireEvent.press(getByTestId('banner-test-id-action-0'));
      expect(onPress).not.toHaveBeenCalled();
      expect(getByTestId('banner-test-id-action-0').props.accessibilityState).toMatchObject({ disabled: true });
    });

    it('does not render the actions container for an empty list', () => {
      const { queryByTestId } = render(<Banner message="m" actions={[]} />);
      expect(queryByTestId('banner-test-id-action-0')).toBeNull();
    });
  });

  describe('dismissing and visibility', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('shows the close button when onClose is passed and hides itself when uncontrolled', () => {
      const onClose = jest.fn();
      const { getByTestId, queryByTestId } = render(<Banner message="m" onClose={onClose} animationDuration={0} />);

      fireEvent.press(getByTestId('banner-test-id-close'));
      expect(onClose).toHaveBeenCalledTimes(1);
      expect(queryByTestId('banner-test-id')).toBeNull();
    });

    it('dismissible shows the close button without onClose and dismissible false hides it', () => {
      const dismissible = render(<Banner message="m" dismissible animationDuration={0} />);
      fireEvent.press(dismissible.getByTestId('banner-test-id-close'));
      expect(dismissible.queryByTestId('banner-test-id')).toBeNull();
      dismissible.unmount();

      const hidden = render(<Banner message="m" onClose={jest.fn()} dismissible={false} />);
      expect(hidden.queryByTestId('banner-test-id-close')).toBeNull();
    });

    it('does not hide itself when controlled, the parent decides', () => {
      const onClose = jest.fn();
      const { getByTestId, queryByTestId, rerender } = render(
        <Banner message="m" visible onClose={onClose} animationDuration={0} />,
      );

      fireEvent.press(getByTestId('banner-test-id-close'));
      expect(onClose).toHaveBeenCalledTimes(1);
      expect(getByTestId('banner-test-id')).toBeTruthy();

      rerender(<Banner message="m" visible={false} onClose={onClose} animationDuration={0} />);
      expect(queryByTestId('banner-test-id')).toBeNull();

      rerender(<Banner message="m" visible onClose={onClose} animationDuration={0} />);
      expect(getByTestId('banner-test-id')).toBeTruthy();
    });

    it('renders nothing when initially not visible', () => {
      const { queryByTestId } = render(<Banner message="m" visible={false} />);
      expect(queryByTestId('banner-test-id')).toBeNull();
    });

    it('animates the opacity out and unmounts when the animation finishes', () => {
      const { getByTestId, queryByTestId, rerender } = render(<Banner message="m" visible animationDuration={200} />);
      expect(style(getByTestId('banner-test-id')).opacity).toBe(1);

      rerender(<Banner message="m" visible={false} animationDuration={200} />);
      expect(getByTestId('banner-test-id')).toBeTruthy();
      act(() => {
        jest.advanceTimersByTime(100);
      });
      const opacity = style(getByTestId('banner-test-id')).opacity;
      expect(opacity).toBeLessThan(1);

      act(() => {
        jest.advanceTimersByTime(300);
      });
      expect(queryByTestId('banner-test-id')).toBeNull();
    });

    it('animates in when it becomes visible', () => {
      const { getByTestId, rerender } = render(<Banner message="m" visible={false} animationDuration={200} />);
      rerender(<Banner message="m" visible animationDuration={200} />);
      expect(getByTestId('banner-test-id')).toBeTruthy();

      act(() => {
        jest.advanceTimersByTime(400);
      });
      expect(style(getByTestId('banner-test-id')).opacity).toBe(1);
    });

    it('stays mounted when the exit animation is interrupted', () => {
      const { getByTestId, rerender } = render(<Banner message="m" visible animationDuration={200} />);
      rerender(<Banner message="m" visible={false} animationDuration={200} />);
      act(() => {
        jest.advanceTimersByTime(50);
      });
      rerender(<Banner message="m" visible animationDuration={200} />);
      act(() => {
        jest.advanceTimersByTime(500);
      });
      expect(getByTestId('banner-test-id')).toBeTruthy();
      expect(style(getByTestId('banner-test-id')).opacity).toBe(1);
    });
  });

  describe('styling', () => {
    it('applies style, sx, titleStyle and messageStyle', () => {
      const { getByTestId, getByText } = render(
        <Banner
          title="Title"
          message="Message"
          style={{ marginTop: 11 }}
          sx={{ p: 30 }}
          titleStyle={{ letterSpacing: 2 }}
          messageStyle={{ letterSpacing: 3 }}
        />,
      );

      expect(style(getByTestId('banner-test-id')).marginTop).toBe(11);
      expect(style(getByTestId('banner-test-id')).padding).toBeDefined();
      expect(style(getByText('Title')).letterSpacing).toBe(2);
      expect(style(getByText('Message')).letterSpacing).toBe(3);
    });
  });

  describe('design', () => {
    it('renders the full-width Material surface by default', () => {
      const { getByTestId } = render(<Banner message="m" actions={[{ label: 'OK' }]} />);
      const container = style(getByTestId('banner-test-id'));

      expect(container.borderRadius).toBeUndefined();
      expect(style(getByTestId('banner-test-id-action-0'))).toMatchObject({ minHeight: 40 });
    });

    it('renders the rounded tinted iOS card with blue text actions', () => {
      const { getByTestId, getByText } = render(
        <Banner design="ios" type="error" message="m" actions={[{ label: 'Fix' }]} onClose={jest.fn()} />,
      );

      expect(style(getByTestId('banner-test-id'))).toMatchObject({ borderRadius: 14, backgroundColor: '#FF3B301F' });
      expect(style(getByText('Fix')).color).toBe('#007AFF');
      expect(style(getByTestId('banner-test-id-close')).borderRadius).toBe(11);
    });

    it('dims a disabled action', () => {
      const { getByTestId } = render(
        <Banner design="ios" message="m" actions={[{ label: 'A' }, { label: 'B', disabled: true }]} />,
      );

      expect(style(getByTestId('banner-test-id-action-1')).opacity).toBe(0.4);
      expect(style(getByTestId('banner-test-id-action-0')).opacity).toBeUndefined();
    });

    it('uses the ThemeProvider design and lets the prop win', () => {
      const provider = render(<Banner message="m" />, { themeProps: { design: 'ios' } });
      expect(style(provider.getByTestId('banner-test-id')).borderRadius).toBe(14);
      provider.unmount();

      const override = render(<Banner design="material" message="m" />, { themeProps: { design: 'ios' } });
      expect(style(override.getByTestId('banner-test-id')).borderRadius).toBeUndefined();
    });

    it('renders in dark mode and for every theme version', () => {
      (['v1', 'v2', 'v3', 'v4', 'v5'] as const).forEach(themeVersion => {
        (['material', 'ios'] as const).forEach(design => {
          const view = render(<Banner design={design} type="warning" title="T" message="M" onClose={jest.fn()} />, {
            themeProps: { themeVersion, mode: 'dark' },
          });
          expect(view.getByText('M')).toBeTruthy();
          view.unmount();
        });
      });
    });
  });
});

describe('Banner accessibility', () => {
  beforeEach(() => {
    (AccessibilityInfo.announceForAccessibility as jest.Mock).mockClear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should announce the title and the message when shown', () => {
    const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');
    render(<Banner title="Heads up" message="Your plan expires soon" />);

    expect(announce).toHaveBeenCalledWith('Heads up. Your plan expires soon');
  });

  it('should grow the small close button to a 44pt touch target', () => {
    const { getByTestId } = render(<Banner message="Hello" dismissible />);
    const close = getByTestId('banner-test-id-close');
    const { width, height } = style(close);
    const { top, bottom, left, right } = close.props.hitSlop;

    expect(width + left + right).toBeGreaterThanOrEqual(44);
    expect(height + top + bottom).toBeGreaterThanOrEqual(44);
  });

  it('should keep the dismiss spacing logical for RTL', () => {
    const { getByTestId } = render(<Banner message="Hello" dismissible />);

    expect(style(getByTestId('banner-test-id-close'))).toMatchObject({ marginStart: 8 });
    expect(style(getByTestId('banner-test-id-close'))).not.toHaveProperty('marginLeft');
  });
});
