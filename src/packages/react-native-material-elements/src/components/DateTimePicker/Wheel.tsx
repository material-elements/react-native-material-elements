import React, { useCallback, useEffect, useRef } from 'react';
import { NativeScrollEvent, NativeSyntheticEvent, Pressable, ScrollView, StyleSheet, Text, TextStyle, View } from 'react-native';
import { wrapValue } from './utils';

export const WHEEL_ITEM_HEIGHT = 36;
const VISIBLE_ROWS = 5;
const LOOP_COPIES = 3;

export interface WheelOption {
  label: string;
  value: number;
}

export interface WheelColumnProps {
  options: WheelOption[];
  /** Index of the selected option */
  selectedIndex: number;
  onSelect: (index: number) => void;
  /** Repeats the options so that scrolling past the last one continues with the first one */
  loop?: boolean;
  disabled?: boolean;
  textStyle?: TextStyle;
  selectionColor: string;
  width?: number;
  accessibilityLabel?: string;
  testID: string;
}

/** iOS style scrolling column that snaps to its items. */
export const WheelColumn = ({
  options,
  selectedIndex,
  onSelect,
  loop = false,
  disabled,
  textStyle,
  selectionColor,
  width,
  accessibilityLabel,
  testID,
}: WheelColumnProps) => {
  const scrollRef = useRef<ScrollView>(null);
  const count = options.length;
  const shouldLoop = loop && count > 1;
  const copies = shouldLoop ? LOOP_COPIES : 1;
  const safeIndex = Math.min(Math.max(selectedIndex, 0), Math.max(count - 1, 0));
  const offsetFor = useCallback((index: number) => (shouldLoop ? count + index : index) * WHEEL_ITEM_HEIGHT, [shouldLoop, count]);

  const scrollToIndex = useCallback(
    (index: number) => scrollRef.current?.scrollTo({ x: 0, y: offsetFor(index), animated: false }),
    [offsetFor],
  );

  useEffect(() => {
    scrollToIndex(safeIndex);
  }, [safeIndex, scrollToIndex, count]);

  const select = (index: number) => {
    const next = shouldLoop ? wrapValue(index, count) : Math.min(Math.max(index, 0), count - 1);
    scrollToIndex(next);
    if (next !== safeIndex) {
      onSelect(next);
    }
  };

  const onScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    select(Math.round(event.nativeEvent.contentOffset.y / WHEEL_ITEM_HEIGHT) - (shouldLoop ? count : 0));
  };

  const onAccessibilityAction = (event: { nativeEvent: { actionName: string } }) => {
    if (event.nativeEvent.actionName === 'increment') {
      select(safeIndex + 1);
    } else if (event.nativeEvent.actionName === 'decrement') {
      select(safeIndex - 1);
    }
  };

  return (
    <View style={[styles.wheel, width ? { width } : styles.flex]} pointerEvents={disabled ? 'none' : 'auto'}>
      <View pointerEvents="none" style={[styles.selection, { backgroundColor: selectionColor }]} />
      <ScrollView
        ref={scrollRef}
        testID={testID}
        accessibilityRole="adjustable"
        accessibilityLabel={accessibilityLabel}
        accessibilityValue={{ text: options[safeIndex]?.label }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={onAccessibilityAction}
        showsVerticalScrollIndicator={false}
        snapToInterval={WHEEL_ITEM_HEIGHT}
        decelerationRate="fast"
        scrollEnabled={!disabled}
        onContentSizeChange={() => scrollToIndex(safeIndex)}
        onMomentumScrollEnd={onScrollEnd}
        contentContainerStyle={styles.content}>
        {Array.from({ length: copies }).map((_, copy) =>
          options.map((option, index) => (
            <Pressable
              key={`${copy}-${option.value}`}
              testID={copy === (shouldLoop ? 1 : 0) ? `${testID}-item-${index}` : `${testID}-item-${index}-copy-${copy}`}
              accessibilityRole="button"
              accessibilityState={{ selected: index === safeIndex }}
              onPress={() => select(index)}
              style={styles.item}>
              <Text style={textStyle}>{option.label}</Text>
            </Pressable>
          )),
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wheel: { height: WHEEL_ITEM_HEIGHT * VISIBLE_ROWS, overflow: 'hidden' },
  flex: { flex: 1 },
  content: { paddingVertical: WHEEL_ITEM_HEIGHT * Math.floor(VISIBLE_ROWS / 2) },
  item: { height: WHEEL_ITEM_HEIGHT, alignItems: 'center', justifyContent: 'center' },
  selection: {
    position: 'absolute',
    left: 4,
    right: 4,
    top: WHEEL_ITEM_HEIGHT * Math.floor(VISIBLE_ROWS / 2),
    height: WHEEL_ITEM_HEIGHT,
    borderRadius: 8,
  },
});
