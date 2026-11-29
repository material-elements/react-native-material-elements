import React, { createRef } from 'react';
import { I18nManager, ScrollView, StyleSheet, Text as RnText } from 'react-native';
import { Breadcrumbs, BreadcrumbItem } from '../src';
import { getBreadcrumbEntries } from '../src/components/Breadcrumbs/utils';
import { fireEvent, render } from './test-utils';

const style = (element: any) => StyleSheet.flatten(element.props.style);

const makeItems = (count: number, onPress?: () => void): BreadcrumbItem[] =>
  Array.from({ length: count }, (_, i) => ({ label: `Item ${i + 1}`, onPress }));

const collapseOptions = { maxItems: 4, itemsBeforeCollapse: 1, itemsAfterCollapse: 2, expanded: false };

describe('getBreadcrumbEntries', () => {
  const labels = (entries: ReturnType<typeof getBreadcrumbEntries>) =>
    entries.map(entry => (entry.type === 'collapse' ? '…' : entry.item.label));

  it('returns every item when they fit in maxItems', () => {
    expect(labels(getBreadcrumbEntries(makeItems(4), collapseOptions))).toEqual(['Item 1', 'Item 2', 'Item 3', 'Item 4']);
  });

  it('collapses the middle items keeping the ones before and after', () => {
    const entries = getBreadcrumbEntries(makeItems(7), collapseOptions);
    expect(labels(entries)).toEqual(['Item 1', '…', 'Item 6', 'Item 7']);
    expect(entries[2]).toMatchObject({ index: 5 });
  });

  it('does not collapse when the shown items would cover all of them', () => {
    const options = { ...collapseOptions, maxItems: 2, itemsBeforeCollapse: 3, itemsAfterCollapse: 3 };
    expect(getBreadcrumbEntries(makeItems(5), options)).toHaveLength(5);
  });

  it('does not collapse when expanded', () => {
    expect(getBreadcrumbEntries(makeItems(10), { ...collapseOptions, expanded: true })).toHaveLength(10);
  });

  it('always keeps the current page and ignores negative counts', () => {
    const entries = getBreadcrumbEntries(makeItems(6), {
      maxItems: 3,
      itemsBeforeCollapse: -2,
      itemsAfterCollapse: 0,
      expanded: false,
    });
    expect(labels(entries)).toEqual(['…', 'Item 6']);
  });

  it('handles an empty list', () => {
    expect(getBreadcrumbEntries([], collapseOptions)).toEqual([]);
  });
});

describe('Breadcrumbs', () => {
  it('renders the items with the default Material separator', () => {
    const { getByText, getAllByText } = render(
      <Breadcrumbs items={[{ label: 'Home' }, { label: 'Library' }, { label: 'Data' }]} />,
    );

    expect(getByText('Home')).toBeTruthy();
    expect(getByText('Library')).toBeTruthy();
    expect(getByText('Data')).toBeTruthy();
    expect(getAllByText('/')).toHaveLength(2);
  });

  it('renders nothing but the scroll view for no items', () => {
    const { getByTestId, queryByText } = render(<Breadcrumbs items={[]} />);
    expect(getByTestId('breadcrumbs-test-id')).toBeTruthy();
    expect(queryByText('/')).toBeNull();
  });

  it('renders a custom separator node or string', () => {
    const node = render(<Breadcrumbs items={makeItems(2)} separator={<RnText>»</RnText>} />);
    expect(node.getByText('»')).toBeTruthy();
    node.unmount();

    const text = render(<Breadcrumbs items={makeItems(3)} separator="-" separatorStyle={{ letterSpacing: 4 }} />);
    expect(text.getAllByText('-')).toHaveLength(2);
    expect(style(text.getAllByText('-')[0]).letterSpacing).toBe(4);
  });

  it('calls onPress of the links and keeps the last item as the current page', () => {
    const onHome = jest.fn();
    const onCurrent = jest.fn();
    const { getByTestId } = render(
      <Breadcrumbs
        items={[
          { label: 'Home', onPress: onHome },
          { label: 'Page', onPress: onCurrent },
        ]}
      />,
    );

    fireEvent.press(getByTestId('breadcrumbs-test-id-item-0'));
    fireEvent.press(getByTestId('breadcrumbs-test-id-item-1'));

    expect(onHome).toHaveBeenCalledTimes(1);
    expect(onCurrent).not.toHaveBeenCalled();
    expect(getByTestId('breadcrumbs-test-id-item-1').props.accessibilityState).toMatchObject({ selected: true });
    expect(getByTestId('breadcrumbs-test-id-item-0').props.accessibilityState).toMatchObject({ selected: false });
    expect(getByTestId('breadcrumbs-test-id-item-0').props.accessibilityRole).toBe('link');
  });

  it('renders items without onPress as plain text', () => {
    const { getByTestId } = render(<Breadcrumbs items={[{ label: 'Static' }, { label: 'Current' }]} />);
    expect(getByTestId('breadcrumbs-test-id-item-0').props.accessibilityRole).toBe('text');
    expect(getByTestId('breadcrumbs-test-id-item-0').props.accessibilityState).toMatchObject({ selected: false });
  });

  it('renders icons as nodes or theme functions', () => {
    const { getByText } = render(
      <Breadcrumbs
        items={[
          { label: 'Home', icon: <RnText>🏠</RnText> },
          { label: 'Docs', icon: () => <RnText>📄</RnText> },
          { label: 'Now' },
        ]}
      />,
    );
    expect(getByText('🏠')).toBeTruthy();
    expect(getByText('📄')).toBeTruthy();
  });

  it('uses a custom testID for an item', () => {
    const { getByTestId } = render(<Breadcrumbs items={[{ label: 'A', testID: 'first' }, { label: 'B' }]} testID="root" />);
    expect(getByTestId('first')).toBeTruthy();
    expect(getByTestId('root-item-1')).toBeTruthy();
    expect(getByTestId('root-separator-0')).toBeTruthy();
  });

  describe('collapsing', () => {
    it('does not collapse with the default maxItems of 8', () => {
      const { queryByTestId, getByText } = render(<Breadcrumbs items={makeItems(8)} />);
      expect(queryByTestId('breadcrumbs-test-id-collapsed')).toBeNull();
      expect(getByText('Item 5')).toBeTruthy();
    });

    it('collapses the middle items into an expandable ellipsis', () => {
      const onExpand = jest.fn();
      const { getByTestId, queryByText, getByText, queryByTestId } = render(
        <Breadcrumbs items={makeItems(7)} maxItems={4} itemsBeforeCollapse={1} itemsAfterCollapse={2} onExpand={onExpand} />,
      );

      expect(queryByText('Item 2')).toBeNull();
      expect(queryByText('Item 5')).toBeNull();
      expect(getByText('Item 1')).toBeTruthy();
      expect(getByText('Item 6')).toBeTruthy();
      expect(getByText('Item 7')).toBeTruthy();
      expect(getByText('…')).toBeTruthy();

      fireEvent.press(getByTestId('breadcrumbs-test-id-collapsed'));

      expect(onExpand).toHaveBeenCalledTimes(1);
      expect(getByText('Item 2')).toBeTruthy();
      expect(getByText('Item 5')).toBeTruthy();
      expect(queryByTestId('breadcrumbs-test-id-collapsed')).toBeNull();
    });

    it('keeps the original index in the test ids of the visible items', () => {
      const { getByTestId } = render(<Breadcrumbs items={makeItems(7)} maxItems={3} />);
      expect(getByTestId('breadcrumbs-test-id-item-0')).toBeTruthy();
      expect(getByTestId('breadcrumbs-test-id-item-6').props.accessibilityState).toMatchObject({ selected: true });
    });

    it('still calls the item handlers after expanding', () => {
      const onPress = jest.fn();
      const { getByTestId } = render(<Breadcrumbs items={makeItems(6, onPress)} maxItems={3} />);

      fireEvent.press(getByTestId('breadcrumbs-test-id-collapsed'));
      fireEvent.press(getByTestId('breadcrumbs-test-id-item-2'));
      expect(onPress).toHaveBeenCalledTimes(1);
    });
  });

  describe('scrolling', () => {
    it('is a horizontal scroll view without indicator', () => {
      const { getByTestId } = render(<Breadcrumbs items={makeItems(3)} />);
      const scroll = getByTestId('breadcrumbs-test-id');
      expect(scroll.props.horizontal).toBe(true);
      expect(scroll.props.showsHorizontalScrollIndicator).toBe(false);
    });

    it('scrolls to the current page when the content size changes and forwards the event', () => {
      const ref = createRef<ScrollView>();
      const onContentSizeChange = jest.fn();
      const { getByTestId } = render(<Breadcrumbs ref={ref} items={makeItems(3)} onContentSizeChange={onContentSizeChange} />);
      const scrollToEnd = jest.fn();
      (ref.current as any).scrollToEnd = scrollToEnd;

      fireEvent(getByTestId('breadcrumbs-test-id'), 'contentSizeChange', 800, 40);
      expect(scrollToEnd).toHaveBeenCalledWith({ animated: false });
      expect(onContentSizeChange).toHaveBeenCalledWith(800, 40);
    });

    it('supports function refs', () => {
      const ref = jest.fn();
      render(<Breadcrumbs ref={ref} items={makeItems(2)} />);
      expect(ref).toHaveBeenCalledWith(expect.anything());
    });
  });

  describe('styling', () => {
    it('applies style, sx, contentContainerStyle, labelStyle and currentLabelStyle', () => {
      const { getByTestId, getByText } = render(
        <Breadcrumbs
          items={[{ label: 'Link', onPress: jest.fn() }, { label: 'Current' }]}
          style={{ marginTop: 5 }}
          sx={{ p: 12 }}
          contentContainerStyle={{ paddingLeft: 9 }}
          labelStyle={{ letterSpacing: 1 }}
          currentLabelStyle={{ letterSpacing: 2 }}
        />,
      );
      const scroll = getByTestId('breadcrumbs-test-id');

      expect(style(scroll).marginTop).toBe(5);
      expect(style(scroll).padding).toBeDefined();
      expect(StyleSheet.flatten(scroll.props.contentContainerStyle).paddingLeft).toBe(9);
      expect(style(getByText('Link')).letterSpacing).toBe(1);
      expect(style(getByText('Current')).letterSpacing).toBe(2);
    });
  });

  describe('design', () => {
    it('renders Material M3 links by default', () => {
      const { getByText, getByTestId } = render(
        <Breadcrumbs items={[{ label: 'Home', onPress: jest.fn() }, { label: 'Now' }]} />,
      );

      expect(getByText('/')).toBeTruthy();
      expect(style(getByTestId('breadcrumbs-test-id-item-0')).borderRadius).toBe(8);
      expect(style(getByText('Now')).fontWeight).toBe('600');
    });

    it('renders blue iOS links with a chevron separator', () => {
      const { getByText, queryByText } = render(
        <Breadcrumbs design="ios" items={[{ label: 'Settings', onPress: jest.fn() }, { label: 'General' }]} />,
      );

      expect(getByText('›')).toBeTruthy();
      expect(queryByText('/')).toBeNull();
      expect(style(getByText('Settings')).color).toBe('#007AFF');
      expect(style(getByText('General')).color).toBe('#000000');
    });

    it('uses the ThemeProvider design and lets the prop win', () => {
      const provider = render(<Breadcrumbs items={makeItems(2)} />, { themeProps: { design: 'ios' } });
      expect(provider.getByText('›')).toBeTruthy();
      provider.unmount();

      const override = render(<Breadcrumbs design="material" items={makeItems(2)} />, { themeProps: { design: 'ios' } });
      expect(override.getByText('/')).toBeTruthy();
    });

    it('renders in dark mode and for every theme version', () => {
      (['v1', 'v2', 'v3', 'v4', 'v5'] as const).forEach(themeVersion => {
        (['material', 'ios'] as const).forEach(design => {
          const view = render(<Breadcrumbs design={design} items={makeItems(10)} maxItems={4} />, {
            themeProps: { themeVersion, mode: 'dark' },
          });
          expect(view.getByText('Item 10')).toBeTruthy();
          view.unmount();
        });
      });
    });
  });
});

describe('Breadcrumbs accessibility and RTL', () => {
  // isRTL is a plain value in the RN mock, expose it as a getter so it can be spied on
  beforeAll(() => {
    Object.defineProperty(I18nManager, 'isRTL', { get: () => false, configurable: true });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  const items: BreadcrumbItem[] = [
    { label: 'Home', onPress: jest.fn() },
    { label: 'Library', accessibilityLabel: 'Library page' },
  ];

  it('should label the links and the current page and enlarge the touch target', () => {
    const { getByTestId } = render(<Breadcrumbs items={items} />);

    const link = getByTestId('breadcrumbs-test-id-item-0');
    expect(link.props.accessibilityRole).toBe('link');
    expect(link.props.accessibilityLabel).toBe('Home');
    expect(link.props.hitSlop).toBeTruthy();
    expect(getByTestId('breadcrumbs-test-id-item-1').props.accessibilityLabel).toBe('Library page');
  });

  it('should mirror the default iOS separator in RTL', () => {
    jest.spyOn(I18nManager, 'isRTL', 'get').mockReturnValue(true);
    const { getByText } = render(<Breadcrumbs items={items} design="ios" />);

    expect(getByText('‹')).toBeTruthy();
  });
});
