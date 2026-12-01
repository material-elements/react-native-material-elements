import React from 'react';
import { StyleSheet, Text as RnText, View } from 'react-native';
import { green, gray, Timeline, TimelineItem } from '../src';
import { render } from './test-utils';

const flat = (element: { props: { style?: unknown } }) => StyleSheet.flatten(element.props.style as never) as Record<string, any>;

const items: TimelineItem[] = [
  { title: 'Order placed', description: 'We received your order', timestamp: '09:00' },
  { title: 'Shipped', timestamp: 'Tomorrow', status: 'success' },
  { title: 'Delivered' },
];

describe('Timeline Component', () => {
  it('should render the title, description and timestamp of every item', () => {
    const { getByText, getByTestId } = render(<Timeline items={items} />);

    expect(getByText('Order placed')).toBeTruthy();
    expect(getByText('We received your order')).toBeTruthy();
    expect(getByText('09:00')).toBeTruthy();
    expect(getByTestId('timeline-item-1-timestamp')).toBeTruthy();
    expect(getByTestId('timeline-item-2-title')).toBeTruthy();
  });

  it('should only render the slots that are provided', () => {
    const { queryByTestId } = render(<Timeline items={[{ title: 'Only title', description: '', timestamp: null }]} />);

    expect(queryByTestId('timeline-item-0-description')).toBeNull();
    expect(queryByTestId('timeline-item-0-timestamp')).toBeNull();
  });

  it('should draw the connector between items but not after the last one', () => {
    const { getByTestId, queryByTestId } = render(<Timeline items={items} />);

    expect(getByTestId('timeline-item-0-connector')).toBeTruthy();
    expect(getByTestId('timeline-item-1-connector')).toBeTruthy();
    expect(queryByTestId('timeline-item-2-connector')).toBeNull();
  });

  it('should expose a list with an accessible label per item', () => {
    const { getByTestId } = render(
      <Timeline items={[...items, { title: <RnText>Node</RnText>, accessibilityLabel: 'Custom label' }]} />,
    );

    expect(getByTestId('timeline').props.accessibilityRole).toBe('list');
    expect(getByTestId('timeline-item-0').props.accessible).toBe(true);
    expect(getByTestId('timeline-item-0').props.accessibilityLabel).toBe('Order placed, We received your order, 09:00');
    expect(getByTestId('timeline-item-2').props.accessibilityLabel).toBe('Delivered');
    expect(getByTestId('timeline-item-3').props.accessibilityLabel).toBe('Custom label');
  });

  it('should accept nodes for the title, description and timestamp', () => {
    const { getByText } = render(
      <Timeline
        items={[
          { title: <RnText>Custom title</RnText>, description: <RnText>Custom body</RnText>, timestamp: <RnText>Now</RnText> },
        ]}
      />,
    );

    expect(getByText('Custom title')).toBeTruthy();
    expect(getByText('Custom body')).toBeTruthy();
    expect(getByText('Now')).toBeTruthy();
  });

  it('should render an element icon or a themed icon function inside a larger marker', () => {
    const { getByText, getByTestId } = render(
      <Timeline
        items={[
          { title: 'A', icon: <RnText>element-icon</RnText> },
          { title: 'B', icon: () => <RnText>fn-icon</RnText> },
          { title: 'C' },
        ]}
      />,
    );

    expect(getByText('element-icon')).toBeTruthy();
    expect(getByText('fn-icon')).toBeTruthy();
    expect(flat(getByTestId('timeline-item-0-marker')).width).toBe(28);
    expect(flat(getByTestId('timeline-item-2-marker')).width).toBe(12);
  });

  it('should color the marker by status and fall back to the default', () => {
    const { getByTestId } = render(<Timeline items={items} />);

    expect(flat(getByTestId('timeline-item-0-marker')).backgroundColor).toBe(gray[400]);
    expect(flat(getByTestId('timeline-item-1-marker')).backgroundColor).toBe(green[600]);
  });

  it('should use the theme colors in material design and the system colors in iOS design', () => {
    const { getByText, getByTestId, rerender } = render(<Timeline items={items} />);
    expect(flat(getByText('Order placed')).color).toBe(gray[900]);
    expect(flat(getByText('We received your order')).color).toBe(gray[600]);
    expect(flat(getByText('09:00')).color).toBe(gray[500]);
    expect(flat(getByTestId('timeline-item-0-connector')).width).toBe(2);

    rerender(<Timeline items={items} design="ios" />);
    expect(flat(getByText('Order placed')).color).toBe('#000000');
    expect(flat(getByText('We received your order')).color).toBe('rgba(60,60,67,0.6)');
    expect(flat(getByTestId('timeline-item-0-marker')).width).toBe(10);
    expect(flat(getByTestId('timeline-item-1-marker')).backgroundColor).toBe('#34C759');
  });

  it('should render in dark mode and for every theme version', () => {
    (['v1', 'v2', 'v3', 'v4', 'v5'] as const).forEach(themeVersion => {
      (['light', 'dark'] as const).forEach(mode => {
        const { getByText, unmount } = render(<Timeline items={items} />, { themeProps: { themeVersion, mode } });
        expect(getByText('Order placed')).toBeTruthy();
        unmount();
      });
    });
  });

  it('should lay out with logical start/end styles so it mirrors in RTL', () => {
    const { getByTestId } = render(<Timeline items={items} />);
    const row = flat(getByTestId('timeline-item-0'));

    expect(row.flexDirection).toBe('row');
    expect(JSON.stringify(row)).not.toMatch(/left|right/i);
  });

  it('should forward the ref, testID, view props and custom styles', () => {
    const ref = React.createRef<View>();
    const { getByTestId } = render(
      <Timeline
        ref={ref}
        testID="events"
        accessibilityLabel="Order events"
        style={{ backgroundColor: 'red' }}
        sx={{ p: 4 }}
        itemStyle={{ opacity: 0.5 }}
        connectorStyle={{ width: 6 }}
        titleStyle={{ fontSize: 40 }}
        descriptionStyle={{ fontSize: 30 }}
        timestampStyle={{ fontSize: 20 }}
        items={[{ key: 'a', testID: 'first', title: 'Title', description: 'Body', timestamp: 'Time' }, { title: 'Second' }]}
      />,
    );

    expect(ref.current).toBeInstanceOf(View);
    expect(getByTestId('events').props.accessibilityLabel).toBe('Order events');
    expect(flat(getByTestId('events')).backgroundColor).toBe('red');
    expect(flat(getByTestId('events-item-first')).opacity).toBe(0.5);
    expect(flat(getByTestId('events-item-first-connector')).width).toBe(6);
    expect(flat(getByTestId('events-item-first-title')).fontSize).toBe(40);
    expect(flat(getByTestId('events-item-first-description')).fontSize).toBe(30);
    expect(flat(getByTestId('events-item-first-timestamp')).fontSize).toBe(20);
  });
});
