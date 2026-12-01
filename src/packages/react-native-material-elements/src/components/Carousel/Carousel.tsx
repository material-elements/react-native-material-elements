import React, { useCallback, useState } from 'react';
import { FlatList, LayoutChangeEvent, ListRenderItemInfo, NativeScrollEvent, NativeSyntheticEvent, View } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { getPageStyles, styles } from './Carousel.styles';
import { CarouselProps } from './Carousel.types';
import { DEFAULT_AUTOPLAY_INTERVAL, getIndexFromOffset, getPageWidth } from './Carousel.utils';
import { CarouselIndicator } from './CarouselIndicator';
import { useCarouselAutoPlay, useCarouselIndex, useCarouselScroll } from './useCarousel';

const defaultKeyExtractor = (_item: unknown, index: number) => String(index);

const CarouselInner = <T,>(
  {
    data,
    renderItem,
    keyExtractor,
    index,
    defaultIndex = 0,
    onIndexChange,
    autoPlay = false,
    autoPlayInterval = DEFAULT_AUTOPLAY_INTERVAL,
    loop = true,
    peek = 0,
    showIndicator = true,
    color,
    indicatorAccessibilityLabel = 'Pagination',
    style,
    sx,
    itemStyle,
    indicatorStyle,
    dotStyle,
    activeDotStyle,
    design,
    onLayout,
    testID = 'carousel',
    ...props
  }: CarouselProps<T>,
  ref: React.ForwardedRef<View>,
) => {
  const colors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const isIOS = useDesign(design) === 'ios';
  const reducedMotion = useReducedMotion();
  const [width, setWidth] = useState(0);
  const count = data.length;
  const peekWidth = Math.max(peek, 0);
  const pageWidth = getPageWidth(width, peekWidth);

  const { current, goTo } = useCarouselIndex({ index, defaultIndex, count, onIndexChange });
  const { listRef, markShown } = useCarouselScroll({ current, pageWidth, reducedMotion });
  const { onDragStart, onDragEnd } = useCarouselAutoPlay({
    enabled: autoPlay,
    interval: autoPlayInterval,
    loop,
    current,
    count,
    goTo,
    reducedMotion,
  });

  const handleLayout = (event: LayoutChangeEvent) => {
    setWidth(event.nativeEvent.layout.width);
    onLayout?.(event);
  };

  const handleMomentumEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const settled = getIndexFromOffset(event.nativeEvent.contentOffset.x, pageWidth, count);
    markShown(settled);
    goTo(settled);
  };

  const renderPage = useCallback(
    ({ item, index: itemIndex }: ListRenderItemInfo<T>) => {
      const active = itemIndex === current;
      return (
        <View
          testID={`${testID}-item-${itemIndex}`}
          accessibilityElementsHidden={!active}
          importantForAccessibility={active ? 'auto' : 'no-hide-descendants'}
          style={[getPageStyles(pageWidth), itemStyle]}>
          {renderItem({ item, index: itemIndex, active })}
        </View>
      );
    },
    [current, itemStyle, pageWidth, renderItem, testID],
  );

  const getItemLayout = useCallback(
    (_items: ArrayLike<T> | null | undefined, itemIndex: number) => ({
      length: pageWidth,
      offset: pageWidth * itemIndex,
      index: itemIndex,
    }),
    [pageWidth],
  );

  return (
    <View
      accessibilityRole="list"
      {...props}
      ref={ref}
      testID={testID}
      onLayout={handleLayout}
      style={[styles.container, style, sx && generateElementStyles(sx)]}>
      <FlatList
        ref={listRef as React.RefObject<FlatList<T>>}
        testID={`${testID}-list`}
        horizontal
        data={data}
        extraData={current}
        renderItem={renderPage}
        keyExtractor={keyExtractor ?? defaultKeyExtractor}
        getItemLayout={getItemLayout}
        showsHorizontalScrollIndicator={false}
        snapToInterval={pageWidth > 0 ? pageWidth : undefined}
        snapToAlignment="start"
        decelerationRate="fast"
        disableIntervalMomentum
        contentContainerStyle={{ paddingHorizontal: peekWidth }}
        onScrollBeginDrag={onDragStart}
        onScrollEndDrag={onDragEnd}
        onMomentumScrollEnd={handleMomentumEnd}
      />
      {showIndicator && count > 0 && (
        <CarouselIndicator
          testID={`${testID}-indicator`}
          count={count}
          current={current}
          colors={colors}
          iosColors={iosColors}
          isIOS={isIOS}
          color={color}
          accessibilityLabel={indicatorAccessibilityLabel}
          style={indicatorStyle}
          dotStyle={dotStyle}
          activeDotStyle={activeDotStyle}
          onStep={delta => goTo(current + delta)}
        />
      )}
    </View>
  );
};

const CarouselBase = React.forwardRef(CarouselInner);
CarouselBase.displayName = 'Carousel';

export const Carousel = CarouselBase as <T>(props: CarouselProps<T> & { ref?: React.Ref<View> }) => React.ReactElement | null;
