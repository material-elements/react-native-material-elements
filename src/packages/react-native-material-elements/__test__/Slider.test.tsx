import React from 'react';
import { I18nManager, View } from 'react-native';
import { Slider } from '../src';
import { act, fireEvent, render, within } from './test-utils';

const createTouch = (startX: number) => {
  let previousX = startX;
  let timestamp = 1;
  const history = (currentX: number, time: number, previous: number) => ({
    indexOfSingleActiveTouch: 0,
    mostRecentTimeStamp: time,
    numberActiveTouches: 1,
    touchBank: [
      {
        touchActive: true,
        startPageX: startX,
        startPageY: 0,
        startTimeStamp: 0,
        currentPageX: currentX,
        currentPageY: 0,
        currentTimeStamp: time,
        previousPageX: previous,
        previousPageY: 0,
        previousTimeStamp: time - 1,
      },
    ],
  });

  return {
    grant: (el: any) =>
      fireEvent(el, 'responderGrant', { nativeEvent: { locationX: startX }, touchHistory: history(startX, timestamp, startX) }),
    moveTo: (el: any, x: number) => {
      timestamp += 1;
      fireEvent(el, 'responderMove', { nativeEvent: {}, touchHistory: history(x, timestamp, previousX) });
      previousX = x;
    },
    release: (el: any) =>
      fireEvent(el, 'responderRelease', { nativeEvent: {}, touchHistory: history(previousX, timestamp, previousX) }),
    terminate: (el: any) =>
      fireEvent(el, 'responderTerminate', { nativeEvent: {}, touchHistory: history(previousX, timestamp, previousX) }),
  };
};

const layout = (el: any, width: number) =>
  fireEvent(el, 'layout', { nativeEvent: { layout: { width, height: 40, x: 0, y: 0 } } });

const flat = (style: any) => (Array.isArray(style) ? Object.assign({}, ...style.flat(5).filter(Boolean)) : style) as any;

const setRTL = (isRTL: boolean) => {
  Object.defineProperty(I18nManager, 'isRTL', { configurable: true, get: () => isRTL });
};

describe('Slider accessibility and RTL', () => {
  afterEach(() => setRTL(false));

  it('should let consumer accessibility props win', () => {
    const { getByTestId } = render(<Slider accessibilityValue={{ text: 'Loud' }} accessibilityState={{ busy: true }} />);

    expect(getByTestId('slider').props.accessibilityValue).toEqual({ text: 'Loud' });
    expect(getByTestId('slider').props.accessibilityState).toEqual(expect.objectContaining({ busy: true, disabled: false }));
  });

  it('should grow the touch area to 44 points once laid out', () => {
    const { getByTestId } = render(<Slider />);

    layout(getByTestId('slider'), 200);

    expect(getByTestId('slider').props.hitSlop).toEqual({ top: 2, bottom: 2, left: 0, right: 0 });
  });

  it.each([
    [false, 100],
    [true, 0],
  ])('should map touches from the reading direction (isRTL: %s)', (isRTL, expected) => {
    setRTL(isRTL);
    const onChange = jest.fn();
    const { getByTestId } = render(<Slider defaultValue={50} onChange={onChange} />);
    const root = getByTestId('slider');
    layout(root, 200);

    act(() => createTouch(190).grant(root));

    expect(onChange).toHaveBeenCalledWith(expected);
  });
});

describe('Slider Component', () => {
  const setup = (props: React.ComponentProps<typeof Slider> = {}) => {
    const utils = render(<Slider {...props} />);
    const root = utils.getByTestId(props.testID ?? 'slider');
    layout(root, 200);
    return { ...utils, root };
  };

  it('should render with default props', () => {
    const { getByTestId, queryByTestId } = render(<Slider />);
    expect(getByTestId('slider')).toBeTruthy();
    expect(getByTestId('slider-track')).toBeTruthy();
    expect(getByTestId('slider-thumb-0')).toBeTruthy();
    expect(queryByTestId('slider-thumb-1')).toBeNull();
    expect(getByTestId('slider').props.accessibilityValue).toEqual({ min: 0, max: 100, now: 0, text: '0' });
  });

  it('should forward the ref', () => {
    const ref = React.createRef<View>();
    render(<Slider ref={ref} />);
    expect(ref.current).toBeInstanceOf(View);
  });

  it('should call the onLayout prop', () => {
    const onLayout = jest.fn();
    const { root } = setup({ onLayout });
    expect(onLayout).toHaveBeenCalledTimes(1);
    expect(root).toBeTruthy();
  });

  describe('value handling', () => {
    it('should render the default value and position the thumb', () => {
      const { getByTestId } = setup({ defaultValue: 50 });
      expect(getByTestId('slider').props.accessibilityValue.now).toBe(50);
      expect(flat(getByTestId('slider-thumb-0').props.style).start).toBe(90);
      expect(flat(getByTestId('slider-fill').props.style).width).toBe(100);
    });

    it('should clamp out of range and invalid values', () => {
      const { getByTestId, rerender } = render(<Slider value={500} />);
      expect(getByTestId('slider').props.accessibilityValue.now).toBe(100);
      rerender(<Slider value={-20} />);
      expect(getByTestId('slider').props.accessibilityValue.now).toBe(0);
      rerender(<Slider value={NaN} min={10} max={20} />);
      expect(getByTestId('slider').props.accessibilityValue.now).toBe(10);
      rerender(<Slider value={[] as unknown as number[]} min={10} max={20} />);
      expect(getByTestId('slider').props.accessibilityValue.now).toBe(10);
    });

    it('should round the value to the step', () => {
      const { getByTestId } = render(<Slider value={37} step={10} />);
      expect(getByTestId('slider').props.accessibilityValue.now).toBe(40);
    });

    it('should handle decimal steps without float errors', () => {
      const { getByTestId } = render(<Slider value={0.3} min={0} max={1} step={0.1} />);
      expect(getByTestId('slider').props.accessibilityValue.now).toBe(0.3);
    });

    it('should allow any value when the step is 0 and fall back to 1 for invalid steps', () => {
      const { getByTestId, rerender } = render(<Slider value={12.34} step={0} />);
      expect(getByTestId('slider').props.accessibilityValue.now).toBe(12.34);
      rerender(<Slider value={12.6} step={NaN} />);
      expect(getByTestId('slider').props.accessibilityValue.now).toBe(13);
      rerender(<Slider value={12.6} step={-5} />);
      expect(getByTestId('slider').props.accessibilityValue.now).toBe(13);
    });

    it('should swap inverted bounds and use defaults for invalid ones', () => {
      const { getByTestId, rerender } = render(<Slider value={5} min={10} max={0} />);
      expect(getByTestId('slider').props.accessibilityValue).toEqual(expect.objectContaining({ min: 0, max: 10, now: 5 }));
      rerender(<Slider value={5} min={NaN} max={Infinity} />);
      expect(getByTestId('slider').props.accessibilityValue).toEqual(expect.objectContaining({ min: 0, max: 100 }));
    });

    it('should not move when min equals max', () => {
      const onChange = jest.fn();
      const { root, getByTestId } = setup({ min: 5, max: 5, onChange });
      createTouch(150).grant(root);
      expect(onChange).not.toHaveBeenCalled();
      expect(getByTestId('slider').props.accessibilityValue.now).toBe(5);
      expect(flat(getByTestId('slider-thumb-0').props.style).start).toBe(0);
    });

    it('should format the value', () => {
      const { getByTestId } = render(<Slider value={40} formatValue={v => `${v}%`} showValue />);
      expect(getByTestId('slider').props.accessibilityValue.text).toBe('40%');
      expect(within(getByTestId('slider-label-0')).getByText('40%')).toBeTruthy();
    });
  });

  describe('interaction', () => {
    it('should jump to the touched position and report changes (uncontrolled)', () => {
      const onChange = jest.fn();
      const onChangeEnd = jest.fn();
      const { root, getByTestId } = setup({ onChange, onChangeEnd });
      const touch = createTouch(100);

      act(() => touch.grant(root));
      expect(onChange).toHaveBeenLastCalledWith(50);
      expect(getByTestId('slider').props.accessibilityValue.now).toBe(50);
      expect(onChangeEnd).not.toHaveBeenCalled();

      act(() => touch.release(root));
      expect(onChangeEnd).toHaveBeenCalledWith(50);
    });

    it('should follow the finger while dragging and clamp at the edges', () => {
      const onChange = jest.fn();
      const onChangeEnd = jest.fn();
      const { root } = setup({ onChange, onChangeEnd, defaultValue: 50 });
      const touch = createTouch(100);

      act(() => touch.grant(root));
      act(() => touch.moveTo(root, 190));
      expect(onChange).toHaveBeenLastCalledWith(100);
      act(() => touch.moveTo(root, 400));
      expect(onChange).toHaveBeenLastCalledWith(100);
      act(() => touch.moveTo(root, -300));
      expect(onChange).toHaveBeenLastCalledWith(0);
      act(() => touch.release(root));
      expect(onChangeEnd).toHaveBeenCalledWith(0);
    });

    it('should snap to the step while dragging', () => {
      const onChange = jest.fn();
      const { root } = setup({ onChange, step: 25 });
      const touch = createTouch(10);

      act(() => touch.grant(root));
      act(() => touch.moveTo(root, 80));
      expect(onChange).toHaveBeenLastCalledWith(50);
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it('should not emit duplicates when the snapped value does not change', () => {
      const onChange = jest.fn();
      const { root } = setup({ onChange, step: 50, defaultValue: 50 });
      const touch = createTouch(100);

      act(() => touch.grant(root));
      act(() => touch.moveTo(root, 105));
      expect(onChange).not.toHaveBeenCalled();
    });

    it('should work as a controlled component and report the last value on end', () => {
      const onChange = jest.fn();
      const onChangeEnd = jest.fn();
      const { root, getByTestId } = setup({ value: 20, onChange, onChangeEnd });
      const touch = createTouch(100);

      act(() => touch.grant(root));
      expect(onChange).toHaveBeenCalledWith(50);
      expect(getByTestId('slider').props.accessibilityValue.now).toBe(20);
      act(() => touch.release(root));
      expect(onChangeEnd).toHaveBeenCalledWith(50);
    });

    it('should finish the drag when the responder terminates', () => {
      const onChangeEnd = jest.fn();
      const { root } = setup({ onChangeEnd });
      const touch = createTouch(100);

      act(() => touch.grant(root));
      act(() => touch.terminate(root));
      act(() => touch.release(root));
      expect(onChangeEnd).toHaveBeenCalledTimes(1);
    });

    it('should show the value bubble only while dragging in the material design', () => {
      const { root, queryByTestId, getByTestId } = setup({ defaultValue: 30 });
      const touch = createTouch(100);

      expect(queryByTestId('slider-label-0')).toBeNull();
      act(() => touch.grant(root));
      expect(within(getByTestId('slider-label-0')).getByText('50')).toBeTruthy();
      act(() => touch.release(root));
      expect(queryByTestId('slider-label-0')).toBeNull();
    });

    it('should ignore touches when disabled', () => {
      const onChange = jest.fn();
      const { root, getByTestId } = setup({ disabled: true, onChange });
      expect(root.props.onStartShouldSetResponder()).toBe(false);
      expect(root.props.onMoveShouldSetResponder()).toBe(false);
      expect(getByTestId('slider').props.accessibilityState).toEqual({ disabled: true });
      expect(flat(root.props.style).opacity).toBe(0.38);
    });

    it('should not let the parent steal the responder', () => {
      const { root } = setup();
      expect(root.props.onResponderTerminationRequest()).toBe(false);
    });

    it('should do nothing when moving without a drag in progress', () => {
      const onChange = jest.fn();
      const { root } = setup({ onChange });
      act(() => createTouch(100).moveTo(root, 150));
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe('range', () => {
    it('should render two thumbs and fill between them', () => {
      const { getByTestId } = setup({ defaultValue: [20, 80] });
      expect(getByTestId('slider-thumb-0')).toBeTruthy();
      expect(getByTestId('slider-thumb-1')).toBeTruthy();
      const fill = flat(getByTestId('slider-fill').props.style);
      expect(fill.start).toBe(46);
      expect(fill.width).toBe(108);
      expect(getByTestId('slider').props.accessible).toBe(false);
      expect(getByTestId('slider-thumb-1').props.accessibilityValue).toEqual({ min: 0, max: 100, now: 80, text: '80' });
    });

    it('should sort the values', () => {
      const { getByTestId } = setup({ value: [80, 20] });
      expect(getByTestId('slider-thumb-0').props.accessibilityValue.now).toBe(20);
      expect(getByTestId('slider-thumb-1').props.accessibilityValue.now).toBe(80);
    });

    it('should move the closest thumb', () => {
      const onChange = jest.fn();
      const { root } = setup({ defaultValue: [20, 80], onChange });

      act(() => createTouch(150).grant(root));
      expect(onChange).toHaveBeenLastCalledWith([20, 78]);

      act(() => createTouch(40).grant(root));
      expect(onChange).toHaveBeenLastCalledWith([17, 78]);
    });

    it('should not let the thumbs cross', () => {
      const onChange = jest.fn();
      const onChangeEnd = jest.fn();
      const { root } = setup({ defaultValue: [40, 60], onChange, onChangeEnd });
      const touch = createTouch(110);

      act(() => touch.grant(root));
      expect(onChange).toHaveBeenLastCalledWith([40, 56]);
      act(() => touch.moveTo(root, 10));
      expect(onChange).toHaveBeenLastCalledWith([40, 40]);
      act(() => touch.release(root));
      expect(onChangeEnd).toHaveBeenCalledWith([40, 40]);

      onChange.mockClear();
      const lowerTouch = createTouch(60);
      act(() => lowerTouch.grant(root));
      act(() => lowerTouch.moveTo(root, 190));
      expect(onChange).toHaveBeenLastCalledWith([40, 40]);
    });

    it('should resolve ties between thumbs on the touched side', () => {
      const onChange = jest.fn();
      const { root } = setup({ defaultValue: [50, 50], onChange });

      act(() => createTouch(150).grant(root));
      expect(onChange).toHaveBeenLastCalledWith([50, 78]);

      act(() => createTouch(10).grant(root));
      expect(onChange).toHaveBeenLastCalledWith([0, 78]);
    });

    it('should pick the upper thumb on equal distance and the lower thumb when stacked at the max', () => {
      const onChange = jest.fn();
      const { root } = setup({ defaultValue: [0, 100], onChange });
      act(() => createTouch(100).grant(root));
      expect(onChange).toHaveBeenLastCalledWith([0, 50]);

      const second = jest.fn();
      const stacked = render(<Slider testID="stacked" defaultValue={[100, 100]} onChange={second} />);
      const stackedRoot = stacked.getByTestId('stacked');
      layout(stackedRoot, 200);
      act(() => createTouch(190).grant(stackedRoot));
      expect(second).not.toHaveBeenCalled();
      act(() => createTouch(100).grant(stackedRoot));
      expect(second).toHaveBeenLastCalledWith([50, 100]);
    });

    it('should stack the active thumb on top and show labels with showValue', () => {
      const { root, getByTestId } = setup({ defaultValue: [20, 80], showValue: true });
      expect(within(getByTestId('slider-label-0')).getByText('20')).toBeTruthy();
      expect(within(getByTestId('slider-label-1')).getByText('80')).toBeTruthy();
      act(() => createTouch(10).grant(root));
      expect(flat(getByTestId('slider-thumb-0').props.style).zIndex).toBe(2);
    });
  });

  describe('accessibility', () => {
    const action = (el: any, actionName: string) => fireEvent(el, 'accessibilityAction', { nativeEvent: { actionName } });

    it('should expose the adjustable role with increment and decrement actions', () => {
      const { getByTestId } = render(<Slider accessibilityLabel="Volume" />);
      const root = getByTestId('slider');
      expect(root.props.accessibilityRole).toBe('adjustable');
      expect(root.props.accessibilityLabel).toBe('Volume');
      expect(root.props.accessibilityActions).toEqual([{ name: 'increment' }, { name: 'decrement' }]);
    });

    it('should change the value by one step', () => {
      const onChange = jest.fn();
      const onChangeEnd = jest.fn();
      const { getByTestId } = render(<Slider defaultValue={10} step={5} onChange={onChange} onChangeEnd={onChangeEnd} />);
      const root = getByTestId('slider');

      act(() => action(root, 'increment'));
      expect(onChange).toHaveBeenLastCalledWith(15);
      expect(onChangeEnd).toHaveBeenLastCalledWith(15);
      expect(getByTestId('slider').props.accessibilityValue.now).toBe(15);
      act(() => action(root, 'decrement'));
      expect(onChange).toHaveBeenLastCalledWith(10);
    });

    it('should use a tenth of the range when the step is 0 and stop at the limits', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<Slider defaultValue={95} step={0} onChange={onChange} />);
      const root = getByTestId('slider');

      act(() => action(root, 'increment'));
      expect(onChange).toHaveBeenLastCalledWith(100);
      onChange.mockClear();
      act(() => action(root, 'increment'));
      expect(onChange).not.toHaveBeenCalled();
    });

    it('should ignore unknown actions and disabled sliders', () => {
      const onChange = jest.fn();
      const { getByTestId, rerender } = render(<Slider defaultValue={10} onChange={onChange} />);
      act(() => action(getByTestId('slider'), 'activate'));
      rerender(<Slider defaultValue={10} onChange={onChange} disabled />);
      act(() => action(getByTestId('slider'), 'increment'));
      expect(onChange).not.toHaveBeenCalled();
    });

    it('should adjust each thumb of a range slider', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<Slider defaultValue={[20, 80]} onChange={onChange} />);

      act(() => action(getByTestId('slider-thumb-0'), 'increment'));
      expect(onChange).toHaveBeenLastCalledWith([21, 80]);
      act(() => action(getByTestId('slider-thumb-1'), 'decrement'));
      expect(onChange).toHaveBeenLastCalledWith([21, 79]);
      expect(getByTestId('slider-thumb-0').props.accessibilityLabel).toBe('Minimum value');
      expect(getByTestId('slider-thumb-1').props.accessibilityLabel).toBe('Maximum value');
    });

    it('should not let range thumbs cross through accessibility actions', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<Slider value={[40, 40]} onChange={onChange} />);
      act(() => action(getByTestId('slider-thumb-0'), 'increment'));
      act(() => action(getByTestId('slider-thumb-1'), 'decrement'));
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe('marks, colors and styles', () => {
    it('should render a mark for every step', () => {
      const { getByTestId, queryByTestId } = setup({ marks: true, min: 0, max: 100, step: 25 });
      expect([0, 1, 2, 3, 4].every(i => getByTestId(`slider-mark-${i}`))).toBe(true);
      expect(queryByTestId('slider-mark-5')).toBeNull();
    });

    it('should not render marks for a continuous or huge range', () => {
      const { queryByTestId, rerender } = render(<Slider marks step={0} />);
      expect(queryByTestId('slider-mark-0')).toBeNull();
      rerender(<Slider marks step={1} max={1000} />);
      expect(queryByTestId('slider-mark-0')).toBeNull();
      rerender(<Slider marks min={3} max={3} />);
      expect(queryByTestId('slider-mark-0')).toBeNull();
    });

    it('should apply custom colors, style and sx', () => {
      const { getByTestId } = render(
        <Slider defaultValue={10} color="red" trackColor="blue" thumbColor="green" style={{ margin: 3 }} sx={{ p: 4 }} />,
      );
      expect(flat(getByTestId('slider-fill').props.style).backgroundColor).toBe('red');
      expect(flat(getByTestId('slider-track').props.style).backgroundColor).toBe('blue');
      expect(flat(getByTestId('slider-thumb-0').props.style).backgroundColor).toBe('green');
      expect(flat(getByTestId('slider').props.style)).toEqual(expect.objectContaining({ margin: 3 }));
      expect(flat(getByTestId('slider').props.style).padding).toBeDefined();
    });
  });

  describe('design', () => {
    it('should render the material slider by default', () => {
      const { getByTestId } = render(<Slider />);
      const thumb = flat(getByTestId('slider-thumb-0').props.style);
      expect(thumb.width).toBe(20);
      expect(flat(getByTestId('slider-track').props.style).height).toBe(6);
    });

    it('should render the iOS slider with a white shadowed thumb', () => {
      const { getByTestId } = render(<Slider design="ios" />);
      const thumb = flat(getByTestId('slider-thumb-0').props.style);
      const track = flat(getByTestId('slider-track').props.style);
      expect(thumb).toEqual(expect.objectContaining({ width: 28, height: 28, backgroundColor: '#FFFFFF', elevation: 0 }));
      expect(thumb.shadowOpacity).toBeGreaterThan(0);
      expect(track.height).toBe(4);
      expect(flat(getByTestId('slider-fill').props.style).backgroundColor).toBe('#007AFF');
    });

    it('should use the iOS metrics for dragging', () => {
      const onChange = jest.fn();
      const { root } = setup({ design: 'ios', onChange });
      act(() => createTouch(100).grant(root));
      expect(onChange).toHaveBeenLastCalledWith(50);
    });

    it('should only show the value label with showValue and dim when disabled in iOS', () => {
      const { root, queryByTestId, getByTestId, rerender } = setup({ design: 'ios' });
      act(() => createTouch(100).grant(root));
      expect(queryByTestId('slider-label-0')).toBeNull();
      rerender(<Slider design="ios" showValue disabled />);
      expect(getByTestId('slider-label-0')).toBeTruthy();
      expect(flat(getByTestId('slider').props.style).opacity).toBe(0.4);
    });

    it('should resolve the design from the ThemeProvider and let the prop win', () => {
      const { getByTestId } = render(
        <>
          <Slider testID="themed" />
          <Slider testID="material" design="material" />
        </>,
        { themeProps: { design: 'ios' } },
      );
      expect(flat(getByTestId('themed-thumb-0').props.style).width).toBe(28);
      expect(flat(getByTestId('material-thumb-0').props.style).width).toBe(20);
    });

    it.each(['v1', 'v2', 'v3', 'v4', 'v5'] as const)('should render in dark mode with theme version %s', version => {
      const { getByTestId } = render(<Slider defaultValue={30} showValue />, {
        themeProps: { mode: 'dark', themeVersion: version },
      });
      expect(getByTestId('slider-fill').props.style).toBeDefined();
      const ios = render(<Slider defaultValue={30} design="ios" />, { themeProps: { mode: 'dark', themeVersion: version } });
      expect(ios.getByTestId('slider-fill')).toBeTruthy();
    });
  });
});
