import React from 'react';
import { Modal, PanResponder, StyleSheet, Text as RNText, View } from 'react-native';
import { BottomSheet } from '../src';
import { act, fireEvent, render } from './test-utils';

const flatten = (style: unknown) => StyleSheet.flatten(style as any) ?? {};

// Window height of the jest environment is 1334 so [0.25, 0.5, 0.9] resolves to 333.5 / 667 / 1200.6 px
const SNAP_POINTS = [0.25, 0.5, 0.9];

describe('BottomSheet', () => {
  let panConfig: any;

  const settleAnimations = () =>
    act(() => {
      jest.runAllTimers();
    });

  const drag = (dy: number, vy = 0) =>
    act(() => {
      panConfig.onPanResponderGrant({}, {});
      panConfig.onPanResponderMove({}, { dy });
      panConfig.onPanResponderRelease({}, { dy, vy });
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
    jest.restoreAllMocks();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  describe('visibility', () => {
    it('should render nothing while hidden', () => {
      const { queryByTestId } = render(<BottomSheet visible={false} />);
      expect(queryByTestId('bottom-sheet')).toBeNull();
    });

    it('should render the title and children when visible', () => {
      const { getByText, getByTestId } = render(
        <BottomSheet visible title="Filters" testID="sheet">
          <RNText>Content</RNText>
        </BottomSheet>,
      );

      expect(getByText('Filters')).toBeTruthy();
      expect(getByText('Content')).toBeTruthy();
      expect(getByTestId('sheet-root').props.accessibilityViewIsModal).toBe(true);
    });

    it('should show and hide the handle with showHandle', () => {
      const { queryByTestId, rerender } = render(<BottomSheet visible />);
      expect(queryByTestId('bottom-sheet-handle')).toBeTruthy();

      rerender(<BottomSheet visible showHandle={false} />);
      expect(queryByTestId('bottom-sheet-handle')).toBeNull();
    });

    it('should unmount after the exit animation and mount again when reopened', () => {
      const { rerender, queryByTestId } = render(<BottomSheet visible />);
      settleAnimations();

      rerender(<BottomSheet visible={false} />);
      settleAnimations();
      expect(queryByTestId('bottom-sheet')).toBeNull();

      rerender(<BottomSheet visible />);
      settleAnimations();
      expect(queryByTestId('bottom-sheet')).toBeTruthy();
    });

    it('should not report a snap change when it opens', () => {
      const onSnapChange = jest.fn();
      render(<BottomSheet visible snapPoints={SNAP_POINTS} initialSnapIndex={1} onSnapChange={onSnapChange} />);
      settleAnimations();

      expect(onSnapChange).not.toHaveBeenCalled();
    });
  });

  describe('dismissal', () => {
    it('should call onClose when the backdrop is pressed', () => {
      const onClose = jest.fn();
      const { getByTestId } = render(<BottomSheet visible onClose={onClose} />);

      fireEvent.press(getByTestId('bottom-sheet-backdrop'));

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('should ignore the backdrop when dismissOnBackdropPress is false', () => {
      const onClose = jest.fn();
      const { getByTestId } = render(<BottomSheet visible onClose={onClose} dismissOnBackdropPress={false} />);

      fireEvent.press(getByTestId('bottom-sheet-backdrop'));

      expect(onClose).not.toHaveBeenCalled();
    });

    it('should call onClose on the hardware back button and the accessibility escape gesture', () => {
      const onClose = jest.fn();
      const { UNSAFE_getByType, getByTestId } = render(<BottomSheet visible onClose={onClose} />);

      act(() => UNSAFE_getByType(Modal).props.onRequestClose());
      act(() => getByTestId('bottom-sheet-root').props.onAccessibilityEscape());

      expect(onClose).toHaveBeenCalledTimes(2);
    });

    it('should not throw without onClose', () => {
      const { getByTestId } = render(<BottomSheet visible />);
      expect(() => fireEvent.press(getByTestId('bottom-sheet-backdrop'))).not.toThrow();
    });
  });

  describe('dragging and snapping', () => {
    const setup = (props: Partial<React.ComponentProps<typeof BottomSheet>> = {}) => {
      const onSnapChange = jest.fn();
      const onClose = jest.fn();
      const view = render(
        <BottomSheet visible snapPoints={SNAP_POINTS} onSnapChange={onSnapChange} onClose={onClose} {...props} />,
      );
      settleAnimations();
      return { ...view, onSnapChange, onClose };
    };

    it('should snap to the nearest snap point when released', () => {
      const { onSnapChange, onClose } = setup();

      drag(-300);
      settleAnimations();

      expect(onSnapChange).toHaveBeenCalledWith(1);
      expect(onClose).not.toHaveBeenCalled();
    });

    it('should take the velocity of the gesture into account', () => {
      const { onSnapChange } = setup();

      drag(-100, -4);

      expect(onSnapChange).toHaveBeenCalledWith(2);
    });

    it('should not report a snap change when released at the same snap point', () => {
      const { onSnapChange, onClose } = setup({ initialSnapIndex: 1 });

      drag(-20);

      expect(onSnapChange).not.toHaveBeenCalled();
      expect(onClose).not.toHaveBeenCalled();
    });

    it('should call onClose when dragged below the lowest snap point', () => {
      const { onClose, onSnapChange } = setup();

      drag(600);

      expect(onClose).toHaveBeenCalledTimes(1);
      expect(onSnapChange).not.toHaveBeenCalled();
    });

    it('should snap back when the parent keeps the sheet visible', () => {
      const { onClose, queryByTestId } = setup();

      drag(600);
      settleAnimations();

      expect(onClose).toHaveBeenCalledTimes(1);
      expect(queryByTestId('bottom-sheet')).toBeTruthy();
    });

    it('should hide after a swipe dismissal when the parent closes the sheet', () => {
      const { rerender, queryByTestId } = setup();

      drag(600);
      rerender(<BottomSheet visible={false} snapPoints={SNAP_POINTS} />);
      settleAnimations();

      expect(queryByTestId('bottom-sheet')).toBeNull();
    });

    it('should stay open when swipeToDismiss is disabled', () => {
      const { onClose, onSnapChange } = setup({ swipeToDismiss: false });

      drag(600);

      expect(onClose).not.toHaveBeenCalled();
      expect(onSnapChange).not.toHaveBeenCalled();
    });

    it('should settle when the gesture is terminated', () => {
      const { onSnapChange } = setup();

      act(() => {
        panConfig.onPanResponderGrant({}, {});
        panConfig.onPanResponderTerminate({}, { dy: -330 });
      });

      expect(onSnapChange).toHaveBeenCalledWith(1);
    });

    it('should only claim vertical drags', () => {
      setup();
      const shouldSet = panConfig.onMoveShouldSetPanResponder;

      expect(shouldSet({}, { dx: 0, dy: 20 })).toBe(true);
      expect(shouldSet({}, { dx: 0, dy: 2 })).toBe(false);
      expect(shouldSet({}, { dx: 30, dy: 10 })).toBe(false);
    });

    it('should keep the sheet within its bounds while dragging', () => {
      setup();

      expect(() =>
        act(() => {
          panConfig.onPanResponderGrant({}, {});
          panConfig.onPanResponderMove({}, { dy: -5000 });
          panConfig.onPanResponderMove({}, { dy: 5000 });
        }),
      ).not.toThrow();
    });
  });

  describe('snap points', () => {
    it('should sort the snap points and accept pixel values', () => {
      const onSnapChange = jest.fn();
      const { getByTestId } = render(
        <BottomSheet visible snapPoints={[600, 200, 400]} initialSnapIndex={0} onSnapChange={onSnapChange} />,
      );
      settleAnimations();

      expect(flatten(getByTestId('bottom-sheet-wrapper').props.style).height).toBe(600);

      drag(-400);
      expect(onSnapChange).toHaveBeenCalledWith(2);
    });

    it('should cap the snap points at the window height and remove duplicates', () => {
      const { getByTestId } = render(<BottomSheet visible snapPoints={[5000, 1, 1334]} />);
      expect(flatten(getByTestId('bottom-sheet-wrapper').props.style).height).toBe(1334);
    });

    it.each([[[NaN, 0, -1]], [[]], [undefined]])('should fall back to half the window for invalid snap points %p', snapPoints => {
      const { getByTestId } = render(<BottomSheet visible snapPoints={snapPoints} />);
      expect(flatten(getByTestId('bottom-sheet-wrapper').props.style).height).toBe(667);
    });

    it.each([-3, 99, NaN])('should clamp the invalid initialSnapIndex %p', initialSnapIndex => {
      const { getByTestId } = render(<BottomSheet visible snapPoints={SNAP_POINTS} initialSnapIndex={initialSnapIndex} />);
      settleAnimations();
      expect(getByTestId('bottom-sheet')).toBeTruthy();
    });

    it('should re-snap when the snap points change while visible', () => {
      const { rerender, getByTestId } = render(<BottomSheet visible snapPoints={[0.3, 0.6]} initialSnapIndex={1} />);
      settleAnimations();

      rerender(<BottomSheet visible snapPoints={[0.3, 0.8]} initialSnapIndex={1} />);
      settleAnimations();

      expect(flatten(getByTestId('bottom-sheet-wrapper').props.style).height).toBeCloseTo(1067.2);
    });
  });

  describe('accessibility', () => {
    const fireAction = (handle: any, actionName: string) =>
      act(() => handle.props.onAccessibilityAction({ nativeEvent: { actionName } }));

    it('should expose the handle as an adjustable element', () => {
      const { getByTestId } = render(<BottomSheet visible />);
      const handle = getByTestId('bottom-sheet-handle');

      expect(handle.props.accessibilityRole).toBe('adjustable');
      expect(handle.props.accessibilityActions).toEqual([{ name: 'increment' }, { name: 'decrement' }]);
    });

    it('should change the snap point with the increment and decrement actions', () => {
      const onSnapChange = jest.fn();
      const { getByTestId } = render(<BottomSheet visible snapPoints={SNAP_POINTS} onSnapChange={onSnapChange} />);
      const handle = getByTestId('bottom-sheet-handle');

      fireAction(handle, 'increment');
      fireAction(handle, 'increment');
      fireAction(handle, 'increment');
      fireAction(handle, 'decrement');
      fireAction(handle, 'activate');

      expect(onSnapChange.mock.calls).toEqual([[1], [2], [1]]);
    });

    it('should mark the title as a header', () => {
      const { getByTestId } = render(<BottomSheet visible title="Filters" />);
      expect(getByTestId('bottom-sheet-title').props.accessibilityRole).toBe('header');
    });
  });

  describe('design', () => {
    const handleSize = (view: ReturnType<typeof render>) => {
      const { width, height } = flatten(view.getByTestId('bottom-sheet-handle').props.style);
      return [width, height];
    };

    it('should render the Material sheet by default', () => {
      const view = render(<BottomSheet visible title="Title" />);
      const sheet = flatten(view.getByTestId('bottom-sheet').props.style);

      expect(handleSize(view)).toEqual([32, 4]);
      expect(sheet).toMatchObject({ borderTopStartRadius: 28, elevation: 2 });
    });

    it('should render the iOS sheet with the design prop', () => {
      const view = render(<BottomSheet visible title="Title" design="ios" />);
      const sheet = flatten(view.getByTestId('bottom-sheet').props.style);

      expect(handleSize(view)).toEqual([36, 5]);
      expect(sheet).toMatchObject({ borderTopStartRadius: 20, borderTopEndRadius: 20, elevation: 0 });
      expect(flatten(view.getByText('Title').props.style)).toMatchObject({ fontWeight: '600', textAlign: 'center' });
    });

    it('should use the ThemeProvider design', () => {
      const view = render(<BottomSheet visible />, { themeProps: { design: 'ios' } });
      expect(handleSize(view)).toEqual([36, 5]);
    });

    it('should let the design prop win over the ThemeProvider design', () => {
      const view = render(<BottomSheet visible design="material" />, { themeProps: { design: 'ios' } });
      expect(handleSize(view)).toEqual([32, 4]);
    });

    it('should use the iOS dark background in dark mode', () => {
      const view = render(<BottomSheet visible design="ios" />, { themeProps: { mode: 'dark' } });
      expect(flatten(view.getByTestId('bottom-sheet').props.style).backgroundColor).toBe('#1C1C1E');
    });

    it.each(['v1', 'v2', 'v3', 'v4', 'v5'] as const)('should render the theme version %s in light and dark mode', version => {
      (['light', 'dark'] as const).forEach(mode => {
        const view = render(<BottomSheet visible title="Title" />, { themeProps: { themeVersion: version, mode } });
        expect(view.getByTestId('bottom-sheet')).toBeTruthy();
        view.unmount();
      });
    });
  });

  describe('styling', () => {
    it('should apply style, sx, extra view props and the ref to the sheet', () => {
      const ref = React.createRef<View>();
      const { getByTestId } = render(
        <BottomSheet visible ref={ref} style={{ marginTop: 3 }} sx={{ p: 4 }} accessibilityLabel="Filters sheet" />,
      );

      const sheet = getByTestId('bottom-sheet');
      expect(flatten(sheet.props.style)).toMatchObject({ marginTop: 3, padding: 4 });
      expect(sheet.props.accessibilityLabel).toBe('Filters sheet');
      expect(ref.current).toBeTruthy();
    });
  });
});

describe('BottomSheet accessibility', () => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => {
    act(() => jest.runOnlyPendingTimers());
    jest.useRealTimers();
  });

  it('should be a dialog with a handle that has a 44pt touch target', () => {
    const { getByTestId } = render(<BottomSheet visible snapPoints={SNAP_POINTS} />);
    const handle = getByTestId('bottom-sheet-handle');
    const { width, height } = flatten(handle.props.style);
    const { top, bottom, left, right } = handle.props.hitSlop;

    expect(getByTestId('bottom-sheet').props.role).toBe('dialog');
    expect(width + left + right).toBeGreaterThanOrEqual(44);
    expect(height + top + bottom).toBeGreaterThanOrEqual(44);
  });

  it('should round the top corners with logical properties', () => {
    const { getByTestId } = render(<BottomSheet visible snapPoints={SNAP_POINTS} />);

    expect(flatten(getByTestId('bottom-sheet').props.style)).toMatchObject({ borderTopStartRadius: 28, borderTopEndRadius: 28 });
  });
});
