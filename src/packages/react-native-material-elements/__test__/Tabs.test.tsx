import React from 'react';
import { I18nManager, ScrollView, StyleSheet, Text as RnText, View } from 'react-native';
import { Tabs, TabsItem, primary, gray, red } from '../src';
import { act, fireEvent, render } from './test-utils';

const flat = (element: { props: { style?: unknown } }) => StyleSheet.flatten(element.props.style as never) as Record<string, any>;

const items: TabsItem[] = [{ label: 'Home' }, { label: 'Search', value: 'search' }, { label: 'Profile' }];

const layout = (x: number, width: number) => ({ nativeEvent: { layout: { x, y: 0, width, height: 48 } } });

describe('Tabs Component', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('should render every tab with the tablist and tab roles', () => {
    const { getByTestId, getByText } = render(<Tabs items={items} />);

    expect(getByTestId('tabs').props.accessibilityRole).toBe('tablist');
    expect(getByText('Home')).toBeTruthy();
    expect(getByText('Search')).toBeTruthy();
    expect(getByText('Profile')).toBeTruthy();
    expect(getByTestId('tabs-tab-0').props.accessibilityRole).toBe('tab');
    expect(getByTestId('tabs-tab-1').props.accessibilityLabel).toBe('Search');
  });

  it('should forward the ref to the root view', () => {
    const ref = React.createRef<View>();
    render(<Tabs ref={ref} items={items} />);

    expect(ref.current).toBeInstanceOf(View);
  });

  it('should select the first tab by default and honour defaultIndex', () => {
    const { getByTestId, unmount } = render(<Tabs items={items} />);
    expect(getByTestId('tabs-tab-0').props.accessibilityState).toEqual(expect.objectContaining({ selected: true }));
    expect(getByTestId('tabs-tab-1').props.accessibilityState).toEqual(expect.objectContaining({ selected: false }));
    unmount();

    const { getByTestId: getByTestIdWithDefault } = render(<Tabs items={items} defaultIndex={2} />);
    expect(getByTestIdWithDefault('tabs-tab-2').props.accessibilityState).toEqual(expect.objectContaining({ selected: true }));
  });

  it('should manage the selection itself when uncontrolled and report the change', () => {
    const onChange = jest.fn();
    const { getByTestId } = render(<Tabs items={items} onChange={onChange} />);

    fireEvent.press(getByTestId('tabs-tab-1'));

    expect(onChange).toHaveBeenCalledWith('search', 1, items[1]);
    expect(getByTestId('tabs-tab-1').props.accessibilityState).toEqual(expect.objectContaining({ selected: true }));

    fireEvent.press(getByTestId('tabs-tab-2'));
    expect(onChange).toHaveBeenLastCalledWith(2, 2, items[2]);
  });

  it('should not report a press on the already selected tab', () => {
    const onChange = jest.fn();
    const { getByTestId } = render(<Tabs items={items} onChange={onChange} />);

    fireEvent.press(getByTestId('tabs-tab-0'));

    expect(onChange).not.toHaveBeenCalled();
  });

  it('should be controlled by selectedIndex', () => {
    const onChange = jest.fn();
    const { getByTestId, rerender } = render(<Tabs items={items} selectedIndex={2} onChange={onChange} />);

    fireEvent.press(getByTestId('tabs-tab-0'));

    expect(onChange).toHaveBeenCalledWith(0, 0, items[0]);
    expect(getByTestId('tabs-tab-2').props.accessibilityState.selected).toBe(true);

    rerender(<Tabs items={items} selectedIndex={0} onChange={onChange} />);
    expect(getByTestId('tabs-tab-0').props.accessibilityState.selected).toBe(true);
  });

  it('should select by value and let it win over selectedIndex', () => {
    const { getByTestId, rerender } = render(<Tabs items={items} value="search" selectedIndex={0} />);
    expect(getByTestId('tabs-tab-1').props.accessibilityState.selected).toBe(true);
    expect(getByTestId('tabs-tab-0').props.accessibilityState.selected).toBe(false);

    rerender(<Tabs items={items} value="unknown" />);
    expect(getByTestId('tabs-tab-0').props.accessibilityState.selected).toBe(false);
    expect(getByTestId('tabs-tab-1').props.accessibilityState.selected).toBe(false);
  });

  it('should not select a disabled tab', () => {
    const onChange = jest.fn();
    const { getByTestId } = render(<Tabs items={[{ label: 'A' }, { label: 'B', disabled: true }]} onChange={onChange} />);

    fireEvent.press(getByTestId('tabs-tab-1'));

    expect(onChange).not.toHaveBeenCalled();
    expect(getByTestId('tabs-tab-1').props.accessibilityState.disabled).toBe(true);
    expect(flat(getByTestId('tabs-tab-1')).opacity).toBe(0.38);
  });

  it('should disable every tab with the disabled prop', () => {
    const onChange = jest.fn();
    const { getByTestId } = render(<Tabs items={items} disabled onChange={onChange} />);

    fireEvent.press(getByTestId('tabs-tab-1'));

    expect(onChange).not.toHaveBeenCalled();
    expect(getByTestId('tabs-tab-0').props.accessibilityState.disabled).toBe(true);
  });

  it('should use the custom testID, item testID and accessibility label', () => {
    const { getByTestId } = render(
      <Tabs testID="nav" items={[{ label: 'A', testID: 'custom-tab', accessibilityLabel: 'First tab' }, { label: 'B' }]} />,
    );

    expect(getByTestId('nav')).toBeTruthy();
    expect(getByTestId('custom-tab').props.accessibilityLabel).toBe('First tab');
    expect(getByTestId('nav-tab-1')).toBeTruthy();
  });

  describe('icons and badges', () => {
    it('should render icon nodes and icon functions receiving the color and selected state', () => {
      const iconFn = jest.fn(({ color }: { color: string }) => <RnText testID="fn-icon">{color}</RnText>);
      const { getByTestId, getByText } = render(
        <Tabs
          items={[
            { label: 'A', icon: <RnText>node-icon</RnText> },
            { label: 'B', icon: iconFn },
          ]}
        />,
      );

      expect(getByText('node-icon')).toBeTruthy();
      expect(iconFn).toHaveBeenCalledWith({ color: gray[600], selected: false });

      fireEvent.press(getByTestId('tabs-tab-1'));
      expect(iconFn).toHaveBeenLastCalledWith({ color: primary[500], selected: true });
    });

    it('should support an icon without a label and the start icon position', () => {
      const { getByTestId, getByText } = render(
        <Tabs
          iconPosition="start"
          items={[{ icon: <RnText>only-icon</RnText> }, { label: 'B', icon: <RnText>start-icon</RnText> }]}
        />,
      );

      expect(getByText('only-icon')).toBeTruthy();
      expect(flat(getByTestId('tabs-tab-1')).minHeight).toBe(48);
    });

    it('should stack the icon above the label by default', () => {
      const { getByTestId } = render(<Tabs items={[{ label: 'A', icon: <RnText>i</RnText> }]} />);

      expect(flat(getByTestId('tabs-tab-0')).minHeight).toBe(64);
    });

    it('should show the badge count, cap it with badgeMax and hide empty counts', () => {
      const { getByTestId, queryByTestId, getByText, rerender } = render(
        <Tabs items={[{ label: 'A', badge: 5 }, { label: 'B', badge: 120 }, { label: 'C', badge: 0 }, { label: 'D' }]} />,
      );

      expect(getByText('5')).toBeTruthy();
      expect(getByText('99+')).toBeTruthy();
      expect(queryByTestId('tabs-badge-2')).toBeNull();
      expect(queryByTestId('tabs-badge-3')).toBeNull();

      rerender(<Tabs badgeMax={9} items={[{ label: 'A', badge: 10, icon: <RnText>i</RnText> }]} />);
      expect(getByText('9+')).toBeTruthy();
      expect(flat(getByTestId('tabs-badge-0')).position).toBe('absolute');
    });
  });

  describe('indicator', () => {
    it('should render the indicator only after the selected tab is measured', () => {
      const { getByTestId, queryByTestId } = render(<Tabs items={items} />);
      expect(queryByTestId('tabs-indicator')).toBeNull();

      fireEvent(getByTestId('tabs-tab-0'), 'layout', layout(0, 100));

      expect(flat(getByTestId('tabs-indicator'))).toEqual(
        expect.objectContaining({ left: 0, width: 100, backgroundColor: primary[500], height: 3 }),
      );
    });

    it('should slide to the newly selected tab', () => {
      const { getByTestId } = render(<Tabs items={items} />);
      fireEvent(getByTestId('tabs-tab-0'), 'layout', layout(0, 100));
      fireEvent(getByTestId('tabs-tab-1'), 'layout', layout(100, 120));

      fireEvent.press(getByTestId('tabs-tab-1'));
      act(() => {
        jest.advanceTimersByTime(500);
      });

      expect(flat(getByTestId('tabs-indicator'))).toEqual(expect.objectContaining({ left: 100, width: 120 }));
    });

    it('should ignore identical layouts and keep the measured values', () => {
      const { getByTestId } = render(<Tabs items={items} />);
      fireEvent(getByTestId('tabs-tab-0'), 'layout', layout(0, 100));
      fireEvent(getByTestId('tabs-tab-0'), 'layout', layout(0, 100));

      expect(flat(getByTestId('tabs-indicator')).width).toBe(100);
    });

    it('should apply the indicator color and style', () => {
      const { getByTestId } = render(<Tabs items={items} indicatorColor="red" indicatorStyle={{ height: 5 }} />);
      fireEvent(getByTestId('tabs-tab-0'), 'layout', layout(0, 100));

      expect(flat(getByTestId('tabs-indicator'))).toEqual(expect.objectContaining({ backgroundColor: 'red', height: 5 }));
    });

    it('should hide the indicator with showIndicator={false}', () => {
      const { getByTestId, queryByTestId } = render(<Tabs items={items} showIndicator={false} />);
      fireEvent(getByTestId('tabs-tab-0'), 'layout', layout(0, 100));

      expect(queryByTestId('tabs-indicator')).toBeNull();
    });
  });

  describe('scrollable', () => {
    it('should render a horizontal scroll view and center the selected tab', () => {
      const scrollTo = jest.spyOn(ScrollView.prototype as any, 'scrollTo').mockImplementation(() => undefined);
      const { getByTestId, UNSAFE_getByType } = render(<Tabs scrollable items={items} />);

      expect(UNSAFE_getByType(ScrollView).props.horizontal).toBe(true);
      expect(flat(getByTestId('tabs-tab-0')).minWidth).toBe(90);

      fireEvent(getByTestId('tabs'), 'layout', layout(0, 300));
      fireEvent(getByTestId('tabs-tab-0'), 'layout', layout(0, 100));
      fireEvent(getByTestId('tabs-tab-1'), 'layout', layout(100, 100));
      fireEvent.press(getByTestId('tabs-tab-1'));

      expect(scrollTo).toHaveBeenLastCalledWith({ x: 0, animated: true });
      scrollTo.mockRestore();
    });

    it('should not wrap the tabs in a scroll view by default', () => {
      const { UNSAFE_queryByType } = render(<Tabs items={items} />);

      expect(UNSAFE_queryByType(ScrollView)).toBeNull();
    });
  });

  it('should call the onLayout handler of the container', () => {
    const onLayout = jest.fn();
    const { getByTestId } = render(<Tabs items={items} onLayout={onLayout} />);

    fireEvent(getByTestId('tabs'), 'layout', layout(0, 300));

    expect(onLayout).toHaveBeenCalledTimes(1);
  });

  describe('styling', () => {
    it('should use the theme colors for the labels', () => {
      const { getByText } = render(<Tabs items={items} />);

      expect(flat(getByText('Home')).color).toBe(primary[500]);
      expect(flat(getByText('Search')).color).toBe(gray[600]);
    });

    it('should apply activeColor and inactiveColor', () => {
      const { getByText } = render(<Tabs items={items} activeColor="#111111" inactiveColor="#222222" />);

      expect(flat(getByText('Home')).color).toBe('#111111');
      expect(flat(getByText('Search')).color).toBe('#222222');
    });

    it('should apply style, sx, tabStyle and labelStyle', () => {
      const { getByTestId, getByText } = render(
        <Tabs
          items={items}
          style={{ backgroundColor: 'pink' }}
          sx={{ m: 4 }}
          tabStyle={{ paddingVertical: 20 }}
          labelStyle={{ letterSpacing: 2 }}
        />,
      );

      expect(flat(getByTestId('tabs'))).toEqual(expect.objectContaining({ backgroundColor: 'pink', margin: 4 }));
      expect(flat(getByTestId('tabs-tab-0')).paddingVertical).toBe(20);
      expect(flat(getByText('Home')).letterSpacing).toBe(2);
    });

    it.each(['v1', 'v2', 'v3', 'v4', 'v5'] as const)('should render in dark mode with theme version %s', themeVersion => {
      const { getByText, getByTestId } = render(<Tabs items={[{ label: 'Home', badge: 2 }]} />, {
        themeProps: { themeVersion, mode: 'dark' },
      });

      expect(getByText('Home')).toBeTruthy();
      expect(getByTestId('tabs-badge-0')).toBeTruthy();
    });
  });

  describe('design', () => {
    it('should render the Material underlined look by default', () => {
      const { getByTestId } = render(<Tabs items={items} />);

      expect(flat(getByTestId('tabs'))).toEqual(
        expect.objectContaining({ borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: gray[300] }),
      );
      expect(flat(getByTestId('tabs')).borderTopWidth).toBeUndefined();
      expect(flat(getByTestId('tabs-tab-0')).minHeight).toBe(48);
    });

    it('should render the iOS tab bar look with the design prop', () => {
      const { getByTestId, getByText, queryByTestId } = render(
        <Tabs design="ios" items={[{ label: 'A', badge: 3, icon: <RnText>i</RnText> }, { label: 'B' }]} />,
      );

      expect(flat(getByTestId('tabs'))).toEqual(
        expect.objectContaining({ backgroundColor: '#FFFFFF', borderTopWidth: StyleSheet.hairlineWidth }),
      );
      expect(flat(getByTestId('tabs-tab-0')).minHeight).toBe(49);
      expect(flat(getByText('A'))).toEqual(expect.objectContaining({ color: '#007AFF', fontSize: 10 }));
      expect(flat(getByText('B')).color).toBe('#8E8E93');
      expect(flat(getByTestId('tabs-badge-0')).backgroundColor).toBe('#FF3B30');
      fireEvent(getByTestId('tabs-tab-0'), 'layout', layout(0, 100));
      expect(queryByTestId('tabs-indicator')).toBeNull();
    });

    it('should dim a pressed iOS tab and dim a disabled one', () => {
      const { getByTestId } = render(<Tabs design="ios" items={[{ label: 'A' }, { label: 'B', disabled: true }]} />);

      fireEvent(getByTestId('tabs-tab-0'), 'responderGrant', { nativeEvent: {}, persist: jest.fn() });
      act(() => {
        jest.advanceTimersByTime(200);
      });
      expect(flat(getByTestId('tabs-tab-0')).opacity).toBe(0.3);
      expect(flat(getByTestId('tabs-tab-1')).opacity).toBe(0.4);
    });

    it('should use the iOS dark colors', () => {
      const { getByTestId, getByText } = render(<Tabs design="ios" items={items} />, { themeProps: { mode: 'dark' } });

      expect(flat(getByTestId('tabs')).backgroundColor).toBe('#1C1C1E');
      expect(flat(getByText('Home')).color).toBe('#0A84FF');
    });

    it('should resolve the design from the ThemeProvider and let the prop win', () => {
      const { getByTestId } = render(
        <>
          <Tabs testID="themed" items={items} />
          <Tabs testID="material" design="material" items={items} />
        </>,
        { themeProps: { design: 'ios' } },
      );

      expect(flat(getByTestId('themed-tab-0')).minHeight).toBe(49);
      expect(flat(getByTestId('material-tab-0')).minHeight).toBe(48);
    });
  });

  it('should color the Material badge with the theme red', () => {
    const { getByTestId } = render(<Tabs items={[{ label: 'A', badge: 1 }]} />);

    expect(flat(getByTestId('tabs-badge-0')).backgroundColor).toBe(red[600]);
  });
});

describe('Tabs accessibility and RTL', () => {
  // isRTL is a plain value in the RN mock, expose it as a getter so it can be spied on
  beforeAll(() => {
    Object.defineProperty(I18nManager, 'isRTL', { get: () => false, configurable: true });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should expose the selected and disabled states of every tab', () => {
    const { getByTestId } = render(<Tabs items={[{ label: 'One' }, { label: 'Two', disabled: true }]} defaultIndex={0} />);

    expect(getByTestId('tabs-tab-0').props.accessibilityState).toMatchObject({ selected: true, disabled: false });
    expect(getByTestId('tabs-tab-1').props.accessibilityState).toMatchObject({ selected: false, disabled: true });
  });

  it('should place the floating badge on the end side in RTL', () => {
    jest.spyOn(I18nManager, 'isRTL', 'get').mockReturnValue(true);
    const { getByTestId } = render(<Tabs items={[{ label: 'One', icon: <RnText>i</RnText>, badge: 3 }]} />);

    expect(flat(getByTestId('tabs-badge-0'))).toMatchObject({ start: '60%' });
    expect(flat(getByTestId('tabs-badge-0'))).not.toHaveProperty('left');
  });
});
