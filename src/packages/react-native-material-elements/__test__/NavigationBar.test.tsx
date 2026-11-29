import React from 'react';
import { AccessibilityInfo, Animated, I18nManager, StyleSheet, Text as RnText, View } from 'react-native';
import { NavigationBar, NavigationBarItem, gray, primary } from '../src';
import { act, configure, fireEvent, render } from './test-utils';

// the badges are hidden from accessibility on purpose, the item label carries the count
configure({ defaultIncludeHiddenElements: true });

const flat = (element: { props: { style?: unknown } }) => StyleSheet.flatten(element.props.style as never) as Record<string, any>;

const items: NavigationBarItem[] = [
  { label: 'Home', icon: <RnText>H</RnText> },
  { label: 'Search', value: 'search', icon: ({ selected }) => <RnText>{selected ? 'S*' : 'S'}</RnText>, badge: 3 },
  { label: 'Profile', icon: <RnText>P</RnText>, badgeDot: true },
  { label: 'Locked', icon: <RnText>L</RnText>, disabled: true },
];

describe('NavigationBar Component', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockReturnValue(new Promise(() => undefined));
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('should render every item with the tablist and tab roles', () => {
    const { getByTestId, getByText } = render(<NavigationBar items={items} />);

    expect(getByTestId('navigation-bar').props.accessibilityRole).toBe('tablist');
    expect(getByText('Home')).toBeTruthy();
    expect(getByTestId('navigation-bar-item-0').props.accessibilityRole).toBe('tab');
    expect(getByTestId('navigation-bar-item-1').props.accessibilityLabel).toBe('Search, 3');
  });

  it('should forward the ref to the root view', () => {
    const ref = React.createRef<View>();
    render(<NavigationBar ref={ref} items={items} />);

    expect(ref.current).toBeInstanceOf(View);
  });

  it('should let consumer accessibility props win', () => {
    const { getByTestId } = render(
      <NavigationBar
        items={[{ label: 'Home', accessibilityLabel: 'Go home', testID: 'home' }]}
        accessibilityRole="toolbar"
        accessibilityLabel="Main navigation"
      />,
    );

    expect(getByTestId('navigation-bar').props.accessibilityRole).toBe('toolbar');
    expect(getByTestId('navigation-bar').props.accessibilityLabel).toBe('Main navigation');
    expect(getByTestId('home').props.accessibilityLabel).toBe('Go home');
  });

  it('should select the first item by default and honour defaultValue', () => {
    const { getByTestId, unmount } = render(<NavigationBar items={items} />);
    expect(getByTestId('navigation-bar-item-0').props.accessibilityState).toEqual(expect.objectContaining({ selected: true }));
    unmount();

    const { getByTestId: getById } = render(<NavigationBar items={items} defaultValue="search" />);
    expect(getById('navigation-bar-item-1').props.accessibilityState).toEqual(expect.objectContaining({ selected: true }));
    expect(getById('navigation-bar-item-0').props.accessibilityState).toEqual(expect.objectContaining({ selected: false }));
  });

  it('should manage the selection when uncontrolled and report changes once', () => {
    const onChange = jest.fn();
    const { getByTestId, getByText } = render(<NavigationBar items={items} onChange={onChange} />);

    fireEvent.press(getByTestId('navigation-bar-item-1'));
    expect(onChange).toHaveBeenCalledWith('search', 1, items[1]);
    expect(getByTestId('navigation-bar-item-1').props.accessibilityState).toEqual(expect.objectContaining({ selected: true }));
    expect(getByText('S*')).toBeTruthy();

    fireEvent.press(getByTestId('navigation-bar-item-1'));
    expect(onChange).toHaveBeenCalledTimes(1);

    fireEvent.press(getByTestId('navigation-bar-item-2'));
    expect(onChange).toHaveBeenLastCalledWith(2, 2, items[2]);
  });

  it('should not change the selection itself when controlled', () => {
    const onChange = jest.fn();
    const { getByTestId, rerender } = render(<NavigationBar items={items} value={0} onChange={onChange} />);

    fireEvent.press(getByTestId('navigation-bar-item-2'));
    expect(onChange).toHaveBeenCalledWith(2, 2, items[2]);
    expect(getByTestId('navigation-bar-item-0').props.accessibilityState).toEqual(expect.objectContaining({ selected: true }));

    rerender(<NavigationBar items={items} value={2} onChange={onChange} />);
    expect(getByTestId('navigation-bar-item-2').props.accessibilityState).toEqual(expect.objectContaining({ selected: true }));
  });

  it('should ignore disabled items and a disabled bar', () => {
    const onChange = jest.fn();
    const { getByTestId, rerender } = render(<NavigationBar items={items} onChange={onChange} />);

    fireEvent.press(getByTestId('navigation-bar-item-3'));
    expect(onChange).not.toHaveBeenCalled();
    expect(getByTestId('navigation-bar-item-3').props.accessibilityState).toEqual(expect.objectContaining({ disabled: true }));

    rerender(<NavigationBar items={items} onChange={onChange} disabled />);
    fireEvent.press(getByTestId('navigation-bar-item-1'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('should render the badge count, cap it with badgeMax and render a dot badge', () => {
    const { getByTestId, queryByTestId, getByText, rerender } = render(<NavigationBar items={items} />);

    expect(getByText('3')).toBeTruthy();
    expect(getByTestId('navigation-bar-badge-2')).toBeTruthy();
    expect(queryByTestId('navigation-bar-badge-0')).toBeNull();

    rerender(<NavigationBar items={[{ label: 'Inbox', badge: 120, icon: <RnText>I</RnText> }]} badgeMax={99} />);
    expect(getByText('99+')).toBeTruthy();
  });

  it('should honour labelVisibility in the material design', () => {
    const { queryByText, rerender } = render(<NavigationBar items={items} labelVisibility="selected" />);
    expect(queryByText('Home')).toBeTruthy();
    expect(queryByText('Search')).toBeNull();

    rerender(<NavigationBar items={items} labelVisibility="never" />);
    expect(queryByText('Home')).toBeNull();
  });

  it('should render the pill indicator in the material design only', () => {
    const { getByTestId, queryByTestId, rerender } = render(<NavigationBar items={items} />);
    expect(getByTestId('navigation-bar-indicator-0')).toBeTruthy();
    expect(flat(getByTestId('navigation-bar-indicator-0')).borderRadius).toBe(16);

    rerender(<NavigationBar items={items} design="ios" />);
    expect(queryByTestId('navigation-bar-indicator-0')).toBeNull();
  });

  it('should use the theme colors in the material design and the system colors in the iOS design', () => {
    const { getByText, rerender } = render(<NavigationBar items={items} />);
    expect(flat(getByText('Home')).color).toBe(primary[500]);
    expect(flat(getByText('Search')).color).toBe(gray[700]);

    rerender(<NavigationBar items={items} design="ios" />);
    expect(flat(getByText('Home')).color).toBe('#007AFF');
    expect(flat(getByText('Home')).fontSize).toBe(10);

    rerender(<NavigationBar items={items} design="ios" activeColor="#ff0000" />);
    expect(flat(getByText('Home')).color).toBe('#ff0000');
  });

  it('should always show the labels in the iOS design', () => {
    const { getByText } = render(<NavigationBar items={items} design="ios" labelVisibility="never" />);

    expect(getByText('Search')).toBeTruthy();
  });

  it('should use logical start/end positions so the layout mirrors in RTL', () => {
    const original = I18nManager.isRTL;
    Object.defineProperty(I18nManager, 'isRTL', { value: true, configurable: true });
    const onChange = jest.fn();
    const { getByTestId } = render(<NavigationBar items={items} onChange={onChange} />);

    fireEvent.press(getByTestId('navigation-bar-item-2'));
    expect(onChange).toHaveBeenCalledWith(2, 2, items[2]);
    expect(flat(getByTestId('navigation-bar-badge-2'))).toEqual(expect.objectContaining({ end: -2 }));
    expect(flat(getByTestId('navigation-bar-badge-2')).right).toBeUndefined();
    expect(flat(getByTestId('navigation-bar-indicator-0')).left).toBeUndefined();
    Object.defineProperty(I18nManager, 'isRTL', { value: original, configurable: true });
  });

  it('should animate the indicator natively and skip the animation when reduced motion is on', async () => {
    const timing = jest.spyOn(Animated, 'timing');
    const { getByTestId, rerender } = render(<NavigationBar items={items} />);

    fireEvent.press(getByTestId('navigation-bar-item-1'));
    expect(timing).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ useNativeDriver: true, duration: 200 }));
    rerender(<NavigationBar items={items} />);

    (AccessibilityInfo.isReduceMotionEnabled as jest.Mock).mockResolvedValue(true);
    const { getByTestId: getReduced } = render(<NavigationBar items={items} />);
    await act(async () => {
      await Promise.resolve();
    });
    timing.mockClear();
    fireEvent.press(getReduced('navigation-bar-item-2'));
    expect(timing).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ duration: 0 }));
  });
});
