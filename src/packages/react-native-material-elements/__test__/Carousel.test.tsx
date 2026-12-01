import React from 'react';
import { AccessibilityInfo, FlatList, StyleSheet, Text as RnText, View } from 'react-native';
import { Carousel, CarouselProps, gray, primary } from '../src';
import { act, fireEvent, render } from './test-utils';

type Slide = { id: string; title: string };

const slides: Slide[] = [
  { id: 'a', title: 'First' },
  { id: 'b', title: 'Second' },
  { id: 'c', title: 'Third' },
];

const flat = (element: { props: { style?: unknown } }) => StyleSheet.flatten(element.props.style as never) as Record<string, any>;

const renderSlide: CarouselProps<Slide>['renderItem'] = ({ item, active }) => (
  <RnText>{active ? `${item.title} (active)` : item.title}</RnText>
);

const layout = (getByTestId: (id: string) => any, width = 300) =>
  fireEvent(getByTestId('carousel'), 'layout', { nativeEvent: { layout: { width, height: 120, x: 0, y: 0 } } });

const settle = (getByTestId: (id: string) => any, x: number) =>
  fireEvent(getByTestId('carousel-list'), 'momentumScrollEnd', { nativeEvent: { contentOffset: { x, y: 0 } } });

const dragEvent = { nativeEvent: { contentOffset: { x: 0, y: 0 } } };

describe('Carousel Component', () => {
  let scrollToOffset: jest.SpyInstance;

  beforeEach(() => {
    jest.useFakeTimers();
    scrollToOffset = jest.spyOn(FlatList.prototype, 'scrollToOffset').mockImplementation(() => undefined);
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockReturnValue(new Promise(() => undefined));
  });

  afterEach(() => {
    act(() => {
      jest.runOnlyPendingTimers();
    });
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it('should render the items, mark the active one and show a dot per item', () => {
    const { getByText, getByTestId } = render(<Carousel data={slides} renderItem={renderSlide} />);

    expect(getByText('First (active)')).toBeTruthy();
    expect(getByText('Second', { includeHiddenElements: true })).toBeTruthy();
    expect(getByTestId('carousel-indicator-dot-2')).toBeTruthy();
    expect(getByTestId('carousel-item-1', { includeHiddenElements: true }).props.importantForAccessibility).toBe(
      'no-hide-descendants',
    );
    expect(getByTestId('carousel-item-0').props.importantForAccessibility).toBe('auto');
  });

  it('should size the pages from the measured width and the peek', () => {
    const onLayout = jest.fn();
    const { getByTestId } = render(<Carousel data={slides} renderItem={renderSlide} peek={20} onLayout={onLayout} />);
    layout(getByTestId);

    expect(onLayout).toHaveBeenCalledTimes(1);
    expect(flat(getByTestId('carousel-item-0')).width).toBe(260);
    expect(getByTestId('carousel-list').props.snapToInterval).toBe(260);
    expect(getByTestId('carousel-list').props.getItemLayout(null, 2)).toEqual({ length: 260, offset: 520, index: 2 });
    expect(flat({ props: { style: getByTestId('carousel-list').props.contentContainerStyle } }).paddingHorizontal).toBe(20);
  });

  it('should not snap before the width is known and ignore a negative peek', () => {
    const { getByTestId } = render(<Carousel data={slides} renderItem={renderSlide} peek={-10} />);

    expect(getByTestId('carousel-list').props.snapToInterval).toBeUndefined();
    layout(getByTestId);
    expect(getByTestId('carousel-list').props.snapToInterval).toBe(300);
  });

  it('should report the settled index when the user swipes (uncontrolled)', () => {
    const onIndexChange = jest.fn();
    const { getByTestId } = render(<Carousel data={slides} renderItem={renderSlide} onIndexChange={onIndexChange} />);
    layout(getByTestId);

    settle(getByTestId, 300);
    expect(onIndexChange).toHaveBeenCalledWith(1);
    expect(flat(getByTestId('carousel-indicator-dot-1')).backgroundColor).toBe(primary[500]);

    settle(getByTestId, 300);
    expect(onIndexChange).toHaveBeenCalledTimes(1);

    settle(getByTestId, 9000);
    expect(onIndexChange).toHaveBeenLastCalledWith(2);
    expect(scrollToOffset).not.toHaveBeenCalledWith(expect.objectContaining({ offset: 600, animated: true }));
  });

  it('should ignore scroll events before the width is known', () => {
    const onIndexChange = jest.fn();
    const { getByTestId } = render(<Carousel data={slides} renderItem={renderSlide} onIndexChange={onIndexChange} />);

    settle(getByTestId, 300);
    expect(onIndexChange).not.toHaveBeenCalled();
  });

  it('should start at the default index and scroll there once measured', () => {
    const { getByTestId } = render(<Carousel data={slides} renderItem={renderSlide} defaultIndex={2} />);
    expect(scrollToOffset).not.toHaveBeenCalled();

    layout(getByTestId);
    expect(scrollToOffset).toHaveBeenCalledWith({ offset: 600, animated: false });
    expect(getByTestId('carousel-indicator').props.accessibilityValue).toEqual({ min: 1, max: 3, now: 3, text: 'Page 3 of 3' });
  });

  it('should follow the controlled index and animate to it', () => {
    const onIndexChange = jest.fn();
    const { getByTestId, rerender } = render(
      <Carousel data={slides} renderItem={renderSlide} index={0} onIndexChange={onIndexChange} />,
    );
    layout(getByTestId);
    scrollToOffset.mockClear();

    rerender(<Carousel data={slides} renderItem={renderSlide} index={1} onIndexChange={onIndexChange} />);
    expect(scrollToOffset).toHaveBeenCalledWith({ offset: 300, animated: true });
    expect(onIndexChange).not.toHaveBeenCalled();

    settle(getByTestId, 0);
    expect(onIndexChange).toHaveBeenCalledWith(0);
    expect(getByTestId('carousel-indicator').props.accessibilityValue.now).toBe(2);
  });

  it('should clamp an out of range index and render nothing for empty data', () => {
    const { getByTestId, rerender, queryByTestId } = render(<Carousel data={slides} renderItem={renderSlide} index={10} />);
    expect(getByTestId('carousel-indicator').props.accessibilityValue.now).toBe(3);

    rerender(<Carousel data={[]} renderItem={renderSlide} index={Number.NaN} />);
    expect(queryByTestId('carousel-indicator')).toBeNull();
  });

  it('should not scroll animated when the user prefers reduced motion', async () => {
    (AccessibilityInfo.isReduceMotionEnabled as jest.Mock).mockResolvedValue(true);
    const { getByTestId, rerender } = render(<Carousel data={slides} renderItem={renderSlide} index={0} />);
    await act(async () => {
      await Promise.resolve();
    });
    layout(getByTestId);
    scrollToOffset.mockClear();

    rerender(<Carousel data={slides} renderItem={renderSlide} index={1} />);
    expect(scrollToOffset).toHaveBeenCalledWith({ offset: 300, animated: false });
  });

  describe('autoplay', () => {
    it('should advance on every interval and wrap to the first item', () => {
      const onIndexChange = jest.fn();
      const { getByTestId } = render(
        <Carousel data={slides} renderItem={renderSlide} autoPlay autoPlayInterval={1000} onIndexChange={onIndexChange} />,
      );
      layout(getByTestId);

      act(() => {
        jest.advanceTimersByTime(1000);
      });
      expect(onIndexChange).toHaveBeenLastCalledWith(1);
      expect(scrollToOffset).toHaveBeenLastCalledWith({ offset: 300, animated: true });

      act(() => {
        jest.advanceTimersByTime(1000);
      });
      act(() => {
        jest.advanceTimersByTime(1000);
      });
      expect(onIndexChange.mock.calls.map(call => call[0])).toEqual([1, 2, 0]);
    });

    it('should use the default interval', () => {
      const onIndexChange = jest.fn();
      const { getByTestId } = render(<Carousel data={slides} renderItem={renderSlide} autoPlay onIndexChange={onIndexChange} />);
      layout(getByTestId);

      act(() => {
        jest.advanceTimersByTime(3999);
      });
      expect(onIndexChange).not.toHaveBeenCalled();
      act(() => {
        jest.advanceTimersByTime(1);
      });
      expect(onIndexChange).toHaveBeenCalledWith(1);
    });

    it('should stop at the last item without loop', () => {
      const onIndexChange = jest.fn();
      const { getByTestId } = render(
        <Carousel
          data={slides}
          renderItem={renderSlide}
          autoPlay
          loop={false}
          defaultIndex={2}
          autoPlayInterval={500}
          onIndexChange={onIndexChange}
        />,
      );
      layout(getByTestId);

      act(() => {
        jest.advanceTimersByTime(5000);
      });
      expect(onIndexChange).not.toHaveBeenCalled();
    });

    it('should pause while the user drags and resume afterwards', () => {
      const onIndexChange = jest.fn();
      const { getByTestId } = render(
        <Carousel data={slides} renderItem={renderSlide} autoPlay autoPlayInterval={1000} onIndexChange={onIndexChange} />,
      );
      layout(getByTestId);

      act(() => {
        jest.advanceTimersByTime(900);
      });
      fireEvent(getByTestId('carousel-list'), 'scrollBeginDrag', dragEvent);
      act(() => {
        jest.advanceTimersByTime(5000);
      });
      expect(onIndexChange).not.toHaveBeenCalled();

      fireEvent(getByTestId('carousel-list'), 'scrollEndDrag', dragEvent);
      act(() => {
        jest.advanceTimersByTime(1000);
      });
      expect(onIndexChange).toHaveBeenCalledWith(1);
    });

    it('should not run when disabled or with a single item', () => {
      const onIndexChange = jest.fn();
      const { getByTestId, rerender } = render(
        <Carousel data={slides} renderItem={renderSlide} autoPlayInterval={100} onIndexChange={onIndexChange} />,
      );
      layout(getByTestId);
      act(() => {
        jest.advanceTimersByTime(1000);
      });

      rerender(<Carousel data={slides.slice(0, 1)} renderItem={renderSlide} autoPlay onIndexChange={onIndexChange} />);
      act(() => {
        jest.advanceTimersByTime(10000);
      });
      expect(onIndexChange).not.toHaveBeenCalled();
    });

    it('should not run when the user prefers reduced motion', async () => {
      (AccessibilityInfo.isReduceMotionEnabled as jest.Mock).mockResolvedValue(true);
      const onIndexChange = jest.fn();
      render(<Carousel data={slides} renderItem={renderSlide} autoPlay autoPlayInterval={100} onIndexChange={onIndexChange} />);
      await act(async () => {
        await Promise.resolve();
      });
      act(() => {
        jest.advanceTimersByTime(1000);
      });
      expect(onIndexChange).not.toHaveBeenCalled();
    });
  });

  describe('accessibility', () => {
    it('should expose the page as an adjustable value and change it with the actions', () => {
      const onIndexChange = jest.fn();
      const { getByTestId } = render(
        <Carousel data={slides} renderItem={renderSlide} indicatorAccessibilityLabel="Slides" onIndexChange={onIndexChange} />,
      );
      const indicator = getByTestId('carousel-indicator');

      expect(indicator.props.accessibilityRole).toBe('adjustable');
      expect(indicator.props.accessibilityLabel).toBe('Slides');
      expect(indicator.props.accessibilityValue).toEqual({ min: 1, max: 3, now: 1, text: 'Page 1 of 3' });

      fireEvent(indicator, 'accessibilityAction', { nativeEvent: { actionName: 'increment' } });
      expect(onIndexChange).toHaveBeenLastCalledWith(1);
      fireEvent(indicator, 'accessibilityAction', { nativeEvent: { actionName: 'decrement' } });
      expect(onIndexChange).toHaveBeenLastCalledWith(0);
      fireEvent(indicator, 'accessibilityAction', { nativeEvent: { actionName: 'activate' } });
      expect(onIndexChange).toHaveBeenCalledTimes(2);
      fireEvent(indicator, 'accessibilityAction', { nativeEvent: { actionName: 'decrement' } });
      expect(onIndexChange).toHaveBeenCalledTimes(2);
    });

    it('should let consumer accessibility props win and hide the indicator on request', () => {
      const { getByTestId, queryByTestId } = render(
        <Carousel
          data={slides}
          renderItem={renderSlide}
          accessibilityRole="none"
          accessibilityLabel="Gallery"
          showIndicator={false}
        />,
      );

      expect(getByTestId('carousel').props.accessibilityRole).toBe('none');
      expect(getByTestId('carousel').props.accessibilityLabel).toBe('Gallery');
      expect(queryByTestId('carousel-indicator')).toBeNull();
    });
  });

  describe('design and theme', () => {
    it('should use the theme colors in material design with a wide active dot', () => {
      const { getByTestId } = render(<Carousel data={slides} renderItem={renderSlide} />);

      expect(flat(getByTestId('carousel-indicator-dot-0'))).toMatchObject({
        width: 24,
        height: 8,
        backgroundColor: primary[500],
      });
      expect(flat(getByTestId('carousel-indicator-dot-1'))).toMatchObject({ width: 8, backgroundColor: gray[400] });
    });

    it('should use the system colors in iOS design', () => {
      const { getByTestId } = render(<Carousel data={slides} renderItem={renderSlide} design="ios" />);

      expect(flat(getByTestId('carousel-indicator-dot-0'))).toMatchObject({ width: 7, height: 7, backgroundColor: '#000000' });
      expect(flat(getByTestId('carousel-indicator-dot-1')).backgroundColor).toBe('#C7C7CC');
    });

    it('should follow the dark theme in iOS design', () => {
      const { getByTestId } = render(<Carousel data={slides} renderItem={renderSlide} design="ios" />, {
        themeProps: { mode: 'dark' } as never,
      });

      expect(flat(getByTestId('carousel-indicator-dot-0')).backgroundColor).not.toBe('#000000');
    });

    it('should apply the color prop in both designs', () => {
      const { getByTestId, rerender } = render(<Carousel data={slides} renderItem={renderSlide} color="#123456" />);
      expect(flat(getByTestId('carousel-indicator-dot-0')).backgroundColor).toBe('#123456');

      rerender(<Carousel data={slides} renderItem={renderSlide} color="#123456" design="ios" />);
      expect(flat(getByTestId('carousel-indicator-dot-0')).backgroundColor).toBe('#123456');
    });
  });

  it('should forward the ref, testID and style props', () => {
    const ref = React.createRef<View>();
    const { getByTestId } = render(
      <Carousel
        ref={ref}
        testID="carousel"
        data={slides}
        renderItem={renderSlide}
        keyExtractor={item => item.id}
        style={{ backgroundColor: 'red' }}
        sx={{ p: 4 }}
        itemStyle={{ opacity: 0.5 }}
        indicatorStyle={{ marginTop: 3 }}
        dotStyle={{ borderWidth: 1 }}
        activeDotStyle={{ borderWidth: 2 }}
      />,
    );

    expect(ref.current).toBeInstanceOf(View);
    expect(flat(getByTestId('carousel')).backgroundColor).toBe('red');
    expect(flat(getByTestId('carousel-item-0')).opacity).toBe(0.5);
    expect(flat(getByTestId('carousel-indicator')).marginTop).toBe(3);
    expect(flat(getByTestId('carousel-indicator-dot-0')).borderWidth).toBe(2);
    expect(flat(getByTestId('carousel-indicator-dot-1')).borderWidth).toBe(1);
  });
});
