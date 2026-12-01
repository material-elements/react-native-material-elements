import React, { useCallback } from 'react';
import { Design } from '../../libraries/themes/design';
import { FlatList, FlatListProps, ListRenderItem, ListRenderItemInfo, StyleSheet, View } from 'react-native';

export interface FlatGirdProps<T> extends Omit<FlatListProps<T>, 'renderItem'> {
  data: T[];
  numColumns?: number;
  renderItem: ListRenderItem<T>;
  spacing?: number;
  /**
   * Visual language used by the components. FlatGrid is purely structural so it has no visual effect,
   * the prop is accepted and not forwarded to the FlatList.
   */
  design?: Design;
}

export const FlatGrid = <T,>({
  data,
  numColumns = 2,
  spacing = 0,
  renderItem,
  design: _design,
  ...flatListProps
}: FlatGirdProps<T>) => {
  const renderGridItem = useCallback(
    (info: ListRenderItemInfo<T>) => (
      <View style={[styles.gridItem, { width: `${100 / numColumns}%`, padding: spacing }]}>
        {renderItem ? renderItem(info) : null}
      </View>
    ),
    [numColumns, spacing, renderItem],
  );

  return (
    <FlatList
      data={data}
      keyExtractor={(_, index) => index.toString()}
      renderItem={renderGridItem}
      numColumns={numColumns}
      showsVerticalScrollIndicator={false}
      {...flatListProps}
    />
  );
};

const styles = StyleSheet.create({
  gridItem: { aspectRatio: 1 },
});
