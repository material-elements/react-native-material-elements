import React, { createRef } from 'react';
import { I18nManager, StyleSheet, Text as RnText, View } from 'react-native';
import { Popover, Tooltip } from '../src';
import { getAvailableSpace, resolvePlacement } from '../src/components/Tooltip/utils';
import { act, fireEvent, render } from './test-utils';

const setRTL = (isRTL: boolean) => Object.defineProperty(I18nManager, 'isRTL', { get: () => isRTL, configurable: true });
const anchorRect = { x: 100, y: 300, width: 80, height: 40 };

const mockMeasure = (rect = anchorRect) => {
  (View as any).prototype.measureInWindow = jest.fn((cb: (x: number, y: number, w: number, h: number) => void) =>
    cb(rect.x, rect.y, rect.width, rect.height),
  );
};

const layoutBubble = (getByTestId: (id: string) => any, testID: string, width = 120, height = 30) => {
  act(() => {
    fireEvent(getByTestId(testID), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height } } });
  });
};

const style = (element: any) => StyleSheet.flatten(element.props.style);

describe('resolvePlacement', () => {
  const window = { width: 400, height: 800 };
  const size = { width: 100, height: 40 };
  const base = { anchor: anchorRect, size, window, gap: 8, padding: 8 };

  it('keeps the preferred placement when it fits', () => {
    expect(resolvePlacement({ ...base, placement: 'top' })).toMatchObject({ placement: 'top', top: 300 - 8 - 40, left: 90 });
    expect(resolvePlacement({ ...base, placement: 'bottom' })).toMatchObject({ placement: 'bottom', top: 348 });
    expect(resolvePlacement({ ...base, anchor: { ...anchorRect, x: 200 }, placement: 'left' })).toMatchObject({
      placement: 'left',
      left: 92,
      top: 300,
    });
    expect(resolvePlacement({ ...base, placement: 'right' })).toMatchObject({ placement: 'right', left: 188, top: 300 });
  });

  it('flips to the opposite side when there is no room and the opposite has more', () => {
    const nearTop = { ...base, anchor: { x: 100, y: 20, width: 80, height: 40 } };
    expect(resolvePlacement({ ...nearTop, placement: 'top' }).placement).toBe('bottom');

    const nearBottom = { ...base, anchor: { x: 100, y: 740, width: 80, height: 40 } };
    expect(resolvePlacement({ ...nearBottom, placement: 'bottom' }).placement).toBe('top');

    const nearLeft = { ...base, anchor: { x: 10, y: 300, width: 40, height: 40 } };
    expect(resolvePlacement({ ...nearLeft, placement: 'left' }).placement).toBe('right');

    const nearRight = { ...base, anchor: { x: 340, y: 300, width: 40, height: 40 } };
    expect(resolvePlacement({ ...nearRight, placement: 'right' }).placement).toBe('left');
  });

  it('does not flip when flip is disabled or when the opposite side has less room', () => {
    const nearTop = { ...base, anchor: { x: 100, y: 20, width: 80, height: 40 } };
    expect(resolvePlacement({ ...nearTop, placement: 'top', flip: false }).placement).toBe('top');

    const tall = { ...base, anchor: { x: 100, y: 100, width: 80, height: 600 }, size: { width: 100, height: 200 } };
    expect(resolvePlacement({ ...tall, placement: 'top' }).placement).toBe('top');
  });

  it('keeps the overlay inside the window and keeps the arrow on the trigger', () => {
    const left = resolvePlacement({ ...base, placement: 'top', anchor: { x: 0, y: 300, width: 20, height: 40 } });
    expect(left.left).toBe(8);
    expect(left.arrowOffset).toBe(14);

    const right = resolvePlacement({ ...base, placement: 'top', anchor: { x: 380, y: 300, width: 20, height: 40 } });
    expect(right.left).toBe(292);
    expect(right.arrowOffset).toBe(86);

    const vertical = resolvePlacement({ ...base, placement: 'right', anchor: { x: 100, y: 790, width: 20, height: 10 } });
    expect(vertical.top).toBe(752);
    expect(vertical.arrowOffset).toBe(26);
  });

  it('never positions an overlay larger than the window outside of the padding', () => {
    const result = resolvePlacement({ ...base, placement: 'top', size: { width: 500, height: 40 } });
    expect(result.left).toBe(8);
  });

  it('computes the available space around the trigger', () => {
    expect(getAvailableSpace('top', anchorRect, window, 8)).toBe(292);
    expect(getAvailableSpace('bottom', anchorRect, window, 8)).toBe(452);
    expect(getAvailableSpace('left', anchorRect, window, 8)).toBe(92);
    expect(getAvailableSpace('right', anchorRect, window, 8)).toBe(212);
  });
});

describe('Tooltip', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mockMeasure();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('is hidden until the trigger is long pressed', () => {
    const { getByTestId, queryByTestId, getByText } = render(
      <Tooltip title="Add to library">
        <RnText>Hold me</RnText>
      </Tooltip>,
    );

    expect(getByText('Hold me')).toBeTruthy();
    expect(queryByTestId('tooltip-content-test-id')).toBeNull();

    fireEvent.press(getByTestId('tooltip-trigger-test-id'));
    expect(queryByTestId('tooltip-content-test-id')).toBeNull();

    fireEvent(getByTestId('tooltip-trigger-test-id'), 'longPress');
    expect(getByText('Add to library')).toBeTruthy();
  });

  it('opens on press when trigger is press and closes from the backdrop', () => {
    const onOpenChange = jest.fn();
    const { getByTestId, queryByTestId } = render(
      <Tooltip title="Tip" trigger="press" onOpenChange={onOpenChange}>
        <RnText>Target</RnText>
      </Tooltip>,
    );

    fireEvent.press(getByTestId('tooltip-trigger-test-id'));
    expect(onOpenChange).toHaveBeenLastCalledWith(true);
    expect(getByTestId('tooltip-content-test-id')).toBeTruthy();

    fireEvent.press(getByTestId('tooltip-backdrop-test-id'));
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(queryByTestId('tooltip-content-test-id')).toBeNull();
  });

  it('closes on the hardware back request', () => {
    const { getByTestId, queryByTestId, UNSAFE_getByType } = render(
      <Tooltip title="Tip" defaultOpen>
        <RnText>Target</RnText>
      </Tooltip>,
    );
    expect(getByTestId('tooltip-content-test-id')).toBeTruthy();

    const { Modal } = require('react-native');
    act(() => UNSAFE_getByType(Modal).props.onRequestClose());
    expect(queryByTestId('tooltip-content-test-id')).toBeNull();
  });

  it('ignores the long press when the trigger is press', () => {
    const { getByTestId, queryByTestId } = render(
      <Tooltip title="Tip" trigger="press">
        <RnText>Target</RnText>
      </Tooltip>,
    );
    fireEvent(getByTestId('tooltip-trigger-test-id'), 'longPress');
    expect(queryByTestId('tooltip-content-test-id')).toBeNull();
  });

  it('is fully driven by open when controlled and notifies onOpenChange', () => {
    const onOpenChange = jest.fn();
    const { getByTestId, queryByTestId, rerender } = render(
      <Tooltip title="Tip" trigger="controlled" open={false} onOpenChange={onOpenChange}>
        <RnText>Target</RnText>
      </Tooltip>,
    );

    fireEvent.press(getByTestId('tooltip-trigger-test-id'));
    fireEvent(getByTestId('tooltip-trigger-test-id'), 'longPress');
    expect(onOpenChange).not.toHaveBeenCalled();

    rerender(
      <Tooltip title="Tip" trigger="controlled" open onOpenChange={onOpenChange}>
        <RnText>Target</RnText>
      </Tooltip>,
    );
    expect(getByTestId('tooltip-content-test-id')).toBeTruthy();

    fireEvent.press(getByTestId('tooltip-backdrop-test-id'));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    // still open because the parent did not update `open`
    expect(queryByTestId('tooltip-content-test-id')).toBeTruthy();
  });

  it('applies enterDelay and leaveDelay and cancels pending requests', () => {
    const { getByTestId, queryByTestId } = render(
      <Tooltip title="Tip" trigger="press" enterDelay={300} leaveDelay={200}>
        <RnText>Target</RnText>
      </Tooltip>,
    );

    fireEvent.press(getByTestId('tooltip-trigger-test-id'));
    expect(queryByTestId('tooltip-content-test-id')).toBeNull();
    act(() => {
      jest.advanceTimersByTime(299);
    });
    expect(queryByTestId('tooltip-content-test-id')).toBeNull();
    act(() => {
      jest.advanceTimersByTime(1);
    });
    expect(getByTestId('tooltip-content-test-id')).toBeTruthy();

    fireEvent.press(getByTestId('tooltip-backdrop-test-id'));
    expect(getByTestId('tooltip-content-test-id')).toBeTruthy();
    act(() => {
      jest.advanceTimersByTime(200);
    });
    expect(queryByTestId('tooltip-content-test-id')).toBeNull();
  });

  it('does not open when disabled and closes when it becomes disabled', () => {
    const { getByTestId, queryByTestId, rerender } = render(
      <Tooltip title="Tip" disabled>
        <RnText>Target</RnText>
      </Tooltip>,
    );
    fireEvent(getByTestId('tooltip-trigger-test-id'), 'longPress');
    expect(queryByTestId('tooltip-content-test-id')).toBeNull();

    rerender(
      <Tooltip title="Tip" open>
        <RnText>Target</RnText>
      </Tooltip>,
    );
    expect(getByTestId('tooltip-content-test-id')).toBeTruthy();
    rerender(
      <Tooltip title="Tip" open disabled>
        <RnText>Target</RnText>
      </Tooltip>,
    );
    expect(queryByTestId('tooltip-content-test-id')).toBeNull();
  });

  it('shows the content when there is no title and ignores touches on the bubble', () => {
    const { getByTestId, getByText } = render(
      <Tooltip content="From content" defaultOpen>
        <RnText>Target</RnText>
      </Tooltip>,
    );
    expect(getByText('From content')).toBeTruthy();
    expect(getByTestId('tooltip-content-test-id').props.pointerEvents).toBe('none');
  });

  it('stays hidden until the bubble is measured, then is placed above the trigger by default', () => {
    const { getByTestId } = render(
      <Tooltip title="Tip" defaultOpen>
        <RnText>Target</RnText>
      </Tooltip>,
    );

    expect(style(getByTestId('tooltip-content-test-id'))).toMatchObject({ opacity: 0 });
    layoutBubble(getByTestId, 'tooltip-content-test-id', 120, 30);

    const bubble = style(getByTestId('tooltip-content-test-id'));
    expect(bubble.opacity).toBeUndefined();
    expect(bubble).toMatchObject({ top: 300 - 6 - 30, left: 80, width: 120 });
  });

  it.each([
    ['bottom', { top: 346, left: 280 }],
    ['left', { top: 305, left: 300 - 6 - 120 }],
    ['right', { top: 305, left: 386 }],
  ] as const)('places the tooltip on the %s side', (placement, expected) => {
    mockMeasure({ x: 300, y: 300, width: 80, height: 40 });
    const { getByTestId } = render(
      <Tooltip title="Tip" placement={placement} defaultOpen>
        <RnText>Target</RnText>
      </Tooltip>,
    );
    layoutBubble(getByTestId, 'tooltip-content-test-id', 120, 30);
    expect(style(getByTestId('tooltip-content-test-id'))).toMatchObject(expected);
  });

  it('flips to the bottom when there is no room above the trigger', () => {
    mockMeasure({ x: 100, y: 10, width: 80, height: 40 });
    const { getByTestId } = render(
      <Tooltip title="Tip" defaultOpen>
        <RnText>Target</RnText>
      </Tooltip>,
    );
    layoutBubble(getByTestId, 'tooltip-content-test-id', 120, 30);
    expect(style(getByTestId('tooltip-content-test-id')).top).toBe(10 + 40 + 6);
  });

  it('does not flip when flip is false', () => {
    mockMeasure({ x: 100, y: 10, width: 80, height: 40 });
    const { getByTestId } = render(
      <Tooltip title="Tip" defaultOpen flip={false}>
        <RnText>Target</RnText>
      </Tooltip>,
    );
    layoutBubble(getByTestId, 'tooltip-content-test-id', 120, 30);
    expect(style(getByTestId('tooltip-content-test-id')).top).toBe(10 - 6 - 30);
  });

  it('ignores identical layout events', () => {
    const { getByTestId } = render(
      <Tooltip title="Tip" defaultOpen>
        <RnText>Target</RnText>
      </Tooltip>,
    );
    layoutBubble(getByTestId, 'tooltip-content-test-id', 120, 30);
    layoutBubble(getByTestId, 'tooltip-content-test-id', 120, 30);
    expect(style(getByTestId('tooltip-content-test-id')).width).toBe(120);
  });

  it('renders an arrow only when requested and points it to the trigger', () => {
    const { getByTestId, queryByTestId } = render(
      <Tooltip title="Tip" defaultOpen arrow>
        <RnText>Target</RnText>
      </Tooltip>,
    );
    expect(queryByTestId('tooltip-content-test-id-arrow')).toBeNull();
    layoutBubble(getByTestId, 'tooltip-content-test-id', 120, 30);

    const arrow = style(getByTestId('tooltip-content-test-id-arrow'));
    expect(arrow).toMatchObject({ bottom: -5, left: 60 - 5 });
    // the gap includes the part of the arrow that sticks out
    expect(style(getByTestId('tooltip-content-test-id')).top).toBe(300 - 6 - 7 - 30);
  });

  it('puts the arrow on the matching edge for every placement', () => {
    mockMeasure({ x: 300, y: 300, width: 80, height: 40 });
    const edges = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' } as const;
    (Object.keys(edges) as (keyof typeof edges)[]).forEach(placement => {
      const { getByTestId, unmount } = render(
        <Tooltip title="Tip" placement={placement} defaultOpen arrow>
          <RnText>Target</RnText>
        </Tooltip>,
      );
      layoutBubble(getByTestId, 'tooltip-content-test-id', 120, 30);
      expect(style(getByTestId('tooltip-content-test-id-arrow'))).toHaveProperty(edges[placement], -5);
      unmount();
    });
  });

  it('can be disabled from the arrow when the value is false', () => {
    const { getByTestId, queryByTestId } = render(
      <Popover content="Body" defaultOpen arrow={false} design="ios">
        <RnText>Target</RnText>
      </Popover>,
    );
    layoutBubble(getByTestId, 'popover-content-test-id');
    expect(queryByTestId('popover-content-test-id-arrow')).toBeNull();
  });

  it('forwards the ref, supports function refs and custom test ids', () => {
    const ref = createRef<View>();
    const fnRef = jest.fn();
    const { getByTestId } = render(
      <>
        <Tooltip ref={ref} title="Tip" testID="trigger" contentTestID="bubble" backdropTestID="backdrop" defaultOpen>
          <RnText>A</RnText>
        </Tooltip>
        <Tooltip ref={fnRef} title="Tip">
          <RnText>B</RnText>
        </Tooltip>
      </>,
    );
    expect(ref.current).toBeTruthy();
    expect(fnRef).toHaveBeenCalledWith(expect.anything());
    expect(getByTestId('trigger')).toBeTruthy();
    expect(getByTestId('bubble')).toBeTruthy();
    expect(getByTestId('backdrop')).toBeTruthy();
  });

  it('applies style, sx, textStyle and wrapperStyle', () => {
    const { getByTestId, getByText } = render(
      <Tooltip
        title="Styled"
        defaultOpen
        style={{ backgroundColor: 'red' }}
        sx={{ p: 20 }}
        textStyle={{ fontSize: 30 }}
        wrapperStyle={{ margin: 3 }}>
        <RnText>Target</RnText>
      </Tooltip>,
    );

    expect(style(getByTestId('tooltip-content-test-id')).backgroundColor).toBe('red');
    expect(style(getByTestId('tooltip-content-test-id')).padding).toBeDefined();
    expect(style(getByText('Styled')).fontSize).toBe(30);
    expect(style(getByTestId('tooltip-trigger-test-id'))).toMatchObject({ margin: 3, alignSelf: 'flex-start' });
  });

  it('exposes the text as accessibility hint and the tooltip role', () => {
    const { getByTestId } = render(
      <Tooltip title="Helpful" defaultOpen>
        <RnText>Target</RnText>
      </Tooltip>,
    );
    expect(getByTestId('tooltip-trigger-test-id').props.accessibilityHint).toBe('Helpful');
    expect(getByTestId('tooltip-content-test-id').props.accessibilityRole).toBe('tooltip');
  });

  describe('design', () => {
    const open = (props: object = {}, themeProps?: object) =>
      render(
        <Tooltip title="Tip" defaultOpen {...props}>
          <RnText>Target</RnText>
        </Tooltip>,
        { themeProps },
      );

    it('renders the Material plain tooltip by default', () => {
      const { getByTestId } = open();
      expect(style(getByTestId('tooltip-content-test-id'))).toMatchObject({ borderRadius: 4 });
    });

    it('renders the dark rounded iOS pill with the design prop', () => {
      const { getByTestId } = open({ design: 'ios' });
      expect(style(getByTestId('tooltip-content-test-id'))).toMatchObject({
        borderRadius: 8,
        backgroundColor: 'rgba(28,28,30,0.94)',
        elevation: 0,
      });
    });

    it('uses the ThemeProvider design and lets the prop win', () => {
      const provider = open({}, { design: 'ios' });
      expect(style(provider.getByTestId('tooltip-content-test-id')).borderRadius).toBe(8);
      provider.unmount();

      const override = open({ design: 'material' }, { design: 'ios' });
      expect(style(override.getByTestId('tooltip-content-test-id')).borderRadius).toBe(4);
    });

    it('renders in dark mode and with every theme version without crashing', () => {
      const dark = open({ design: 'ios' }, { mode: 'dark' });
      expect(style(dark.getByTestId('tooltip-content-test-id')).backgroundColor).toBe('#3A3A3C');
      dark.unmount();

      (['v1', 'v2', 'v3', 'v4', 'v5'] as const).forEach(themeVersion => {
        const view = open({}, { themeVersion, mode: 'dark' });
        expect(view.getByText('Tip')).toBeTruthy();
        view.unmount();
      });
    });
  });
});

describe('Popover', () => {
  beforeEach(() => {
    mockMeasure();
  });

  const renderPopover = (props: object = {}, themeProps?: object) =>
    render(
      <Popover content={<RnText>Rich content</RnText>} {...props}>
        <RnText>Target</RnText>
      </Popover>,
      { themeProps },
    );

  it('opens on press by default and renders arbitrary content', () => {
    const { getByTestId, getByText, queryByText } = renderPopover();
    expect(queryByText('Rich content')).toBeNull();

    fireEvent.press(getByTestId('popover-trigger-test-id'));
    expect(getByText('Rich content')).toBeTruthy();
    expect(getByTestId('popover-trigger-test-id').props.accessibilityState).toMatchObject({ expanded: true });
  });

  it('opens on long press when requested', () => {
    const { getByTestId, queryByText, getByText } = renderPopover({ trigger: 'longPress' });
    fireEvent.press(getByTestId('popover-trigger-test-id'));
    expect(queryByText('Rich content')).toBeNull();
    fireEvent(getByTestId('popover-trigger-test-id'), 'longPress');
    expect(getByText('Rich content')).toBeTruthy();
  });

  it('renders a title above string content and keeps interactive content pressable', () => {
    const onPress = jest.fn();
    const { getByText, getByTestId } = render(
      <Popover title="Filters" content="Choose a filter" defaultOpen>
        <RnText>Target</RnText>
      </Popover>,
    );
    expect(getByText('Filters')).toBeTruthy();
    expect(getByText('Choose a filter')).toBeTruthy();
    expect(getByTestId('popover-content-test-id').props.pointerEvents).toBe('auto');

    const interactive = render(
      <Popover content={<RnText onPress={onPress}>Tap me</RnText>} defaultOpen>
        <RnText>Target</RnText>
      </Popover>,
    );
    fireEvent.press(interactive.getByText('Tap me'));
    expect(onPress).toHaveBeenCalled();
  });

  it('is controlled with open and onOpenChange', () => {
    const onOpenChange = jest.fn();
    const { getByTestId, queryByText } = renderPopover({ open: true, onOpenChange });

    fireEvent.press(getByTestId('popover-backdrop-test-id'));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(queryByText('Rich content')).toBeTruthy();
  });

  it('renders the iOS card with an arrow by default and the Material rich popover without', () => {
    const ios = renderPopover({ defaultOpen: true, design: 'ios' });
    layoutBubble(ios.getByTestId, 'popover-content-test-id', 200, 100);
    expect(style(ios.getByTestId('popover-content-test-id'))).toMatchObject({
      borderRadius: 14,
      backgroundColor: '#FFFFFF',
      elevation: 0,
    });
    expect(ios.getByTestId('popover-content-test-id-arrow')).toBeTruthy();
    ios.unmount();

    const material = renderPopover({ defaultOpen: true });
    layoutBubble(material.getByTestId, 'popover-content-test-id', 200, 100);
    expect(style(material.getByTestId('popover-content-test-id'))).toMatchObject({ borderRadius: 12, elevation: 4 });
    expect(material.queryByTestId('popover-content-test-id-arrow')).toBeNull();
  });

  it('places below the trigger by default and honors the placement prop', () => {
    const below = renderPopover({ defaultOpen: true });
    layoutBubble(below.getByTestId, 'popover-content-test-id', 200, 100);
    expect(style(below.getByTestId('popover-content-test-id')).top).toBe(300 + 40 + 6);
    below.unmount();

    const above = renderPopover({ defaultOpen: true, placement: 'top' });
    layoutBubble(above.getByTestId, 'popover-content-test-id', 200, 100);
    expect(style(above.getByTestId('popover-content-test-id')).top).toBe(300 - 6 - 100);
  });

  it('renders in dark mode with the iOS design', () => {
    const { getByTestId } = renderPopover({ defaultOpen: true, design: 'ios' }, { mode: 'dark' });
    expect(style(getByTestId('popover-content-test-id')).backgroundColor).toBe('#1C1C1E');
  });
});

describe('Tooltip RTL', () => {
  afterEach(() => {
    setRTL(false);
    jest.restoreAllMocks();
  });

  it('should anchor the bubble and the arrow from the physical left edge in RTL', () => {
    setRTL(true);
    mockMeasure();
    const { getByTestId } = render(
      <Tooltip title="Tip" defaultOpen arrow>
        <RnText>Target</RnText>
      </Tooltip>,
    );
    layoutBubble(getByTestId, 'tooltip-content-test-id', 120, 30);

    const bubble = style(getByTestId('tooltip-content-test-id'));
    expect(bubble).toMatchObject({ end: 80, width: 120 });
    expect(bubble).not.toHaveProperty('left');
    expect(style(getByTestId('tooltip-content-test-id-arrow'))).toMatchObject({ bottom: -5, end: 60 - 5 });
  });

  it('should expose the tooltip role and a polite live region', () => {
    mockMeasure();
    const { getByTestId } = render(
      <Tooltip title="Tip" defaultOpen>
        <RnText>Target</RnText>
      </Tooltip>,
    );

    expect(getByTestId('tooltip-content-test-id').props).toMatchObject({
      accessibilityRole: 'tooltip',
      accessibilityLiveRegion: 'polite',
    });
  });
});
