import React from 'react';
import { GridItemProps, GridProps } from './Grid.types';

const TOTAL_COLUMNS = 12;

const GRID_PROP_KEYS = [
  'container',
  'item',
  'width',
  'spacing',
  'columnSpacing',
  'rowSpacing',
  'size',
  'gridInnerContainerStyles',
  'leftSpacing',
  'rightSpacing',
  'topSpacing',
  'bottomSpacing',
];

export const omitGridProps = <P extends object>(props: P) =>
  Object.fromEntries(Object.entries(props).filter(([name]) => !GRID_PROP_KEYS.includes(name))) as Omit<P, keyof GridProps>;

interface RowState {
  total: number;
  row: number;
}

const advanceRow = ({ total, row }: RowState, childSize: number, nextRowItemSize: number) => {
  let isLastInRow: boolean;
  let nextTotal = total;
  let nextRow = row;

  if (total + childSize > TOTAL_COLUMNS) {
    isLastInRow = true;
    nextTotal = childSize;
    nextRow += 1;
  } else {
    nextTotal += childSize;
    isLastInRow = nextTotal + nextRowItemSize > TOTAL_COLUMNS;
    if (isLastInRow) {
      nextTotal = 0;
      nextRow += 1;
    }
  }

  if (nextTotal === TOTAL_COLUMNS) {
    isLastInRow = true;
    nextTotal = 0;
    nextRow += 1;
  }

  return { state: { total: nextTotal, row: nextRow }, isLastInRow };
};

const getNextRowItemSize = (childArray: React.ReactNode[], index: number): number => {
  const nextRowItem = childArray[index + 1];
  return React.isValidElement<GridItemProps>(nextRowItem) ? nextRowItem.props.size ?? 0 : 0;
};

const half = (value: number) => (typeof value === 'number' && value > 0 ? value / 2 : undefined);

interface ChildSpacingArgs {
  childSize: number;
  nextRowItemSize: number;
  isFirstInRow: boolean;
  isFirstRow: boolean;
  isLastInRow: boolean;
  spacing: number;
  columnSpacing: number;
  rowSpacing: number;
}

const hasRightSpacingInRow = ({
  childSize,
  nextRowItemSize,
  isFirstInRow,
  isLastInRow,
}: Pick<ChildSpacingArgs, 'childSize' | 'nextRowItemSize' | 'isFirstInRow' | 'isLastInRow'>) => {
  if (isFirstInRow) {
    return !isLastInRow || childSize < TOTAL_COLUMNS;
  }
  return !isLastInRow && childSize + nextRowItemSize > TOTAL_COLUMNS;
};

const resolveSpacings = ({
  spacing,
  columnSpacing,
  rowSpacing,
}: Pick<ChildSpacingArgs, 'spacing' | 'columnSpacing' | 'rowSpacing'>) => ({
  gap: half(spacing) ?? half(columnSpacing),
  topSpacing: typeof rowSpacing === 'number' && rowSpacing > 0 ? rowSpacing : spacing,
});

const getChildSpacingProps = ({
  isFirstInRow,
  isFirstRow,
  isLastInRow,
  spacing,
  columnSpacing,
  rowSpacing,
  ...sizes
}: ChildSpacingArgs): GridItemProps => {
  const { gap, topSpacing } = resolveSpacings({ spacing, columnSpacing, rowSpacing });
  const hasRightSpacing = hasRightSpacingInRow({ ...sizes, isFirstInRow, isLastInRow });
  const isMiddleOfRow = !isFirstInRow && !isLastInRow;
  const isEndOfRow = isLastInRow && !isFirstInRow;

  return {
    ...((isMiddleOfRow || isEndOfRow) && { leftSpacing: gap }),
    ...((isMiddleOfRow || hasRightSpacing) && { rightSpacing: gap }),
    ...(!isFirstRow && { topSpacing }),
  };
};

type GridSpacings = Pick<ChildSpacingArgs, 'spacing' | 'columnSpacing' | 'rowSpacing'>;

const layoutChild = (
  child: React.ReactElement<GridItemProps>,
  nextRowItemSize: number,
  rowState: RowState,
  spacings: GridSpacings,
) => {
  const childSize = child.props.size || 1;
  const isFirstInRow = rowState.total === 0;
  const isFirstRow = rowState.row === 1;
  const { state, isLastInRow } = advanceRow(rowState, childSize, nextRowItemSize);
  const childProps = getChildSpacingProps({ childSize, nextRowItemSize, isFirstInRow, isFirstRow, isLastInRow, ...spacings });

  return { state, element: React.cloneElement(child, { ...childProps, ...child.props }) };
};

export const layoutGridChildren = (children: React.ReactNode, spacings: GridSpacings) => {
  const childArray = React.Children.toArray(children);
  let rowState: RowState = { total: 0, row: 1 };

  return childArray.map((child, index) => {
    if (!React.isValidElement<GridItemProps>(child)) {
      return child;
    }
    const { state, element } = layoutChild(child, getNextRowItemSize(childArray, index), rowState, spacings);
    rowState = state;
    return element;
  });
};
