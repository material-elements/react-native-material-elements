import React from 'react';
import { AccessibilityInfo, StyleSheet, Text as RnText, View } from 'react-native';
import { DataTable, DataTableColumn, gray, primary } from '../src';
import { act, fireEvent, render, within } from './test-utils';

const flat = (element: { props: { style?: unknown } }) => StyleSheet.flatten(element.props.style as never) as Record<string, any>;

type Person = { id: number; name: string; age: number; city?: string };

const data: Person[] = [
  { id: 1, name: 'Charlie', age: 35, city: 'Paris' },
  { id: 2, name: 'alice', age: 28, city: 'Oslo' },
  { id: 3, name: 'Bob', age: 42 },
  { id: 4, name: 'Dave', age: 19, city: 'Rome' },
  { id: 5, name: 'Eve', age: 51, city: 'Lima' },
];

const columns: DataTableColumn<Person>[] = [
  { key: 'name', title: 'Name', sortable: true },
  { key: 'age', title: 'Age', sortable: true, align: 'end', width: 80 },
  { key: 'city', title: 'City' },
];

const renderedNames = (utils: ReturnType<typeof render>) =>
  utils.getAllByTestId(/^data-table-cell-\d+-name$/).map(cell => within(cell).UNSAFE_getByType(RnText).props.children as string);

describe('DataTable Component', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockReturnValue(new Promise(() => undefined));
  });

  afterEach(() => {
    act(() => {
      jest.runOnlyPendingTimers();
    });
    jest.restoreAllMocks();
    jest.clearAllTimers();
  });

  it('should render the headers and the cells of every row', () => {
    const { getByText, getByTestId } = render(<DataTable columns={columns} data={data} />);

    expect(getByTestId('data-table').props.role).toBe('grid');
    expect(getByText('Name')).toBeTruthy();
    expect(getByTestId('data-table-header-name').props.accessibilityRole).toBe('button');
    expect(getByTestId('data-table-header-city').props.accessibilityRole).toBe('header');
    expect(getByText('Charlie')).toBeTruthy();
    expect(getByText('Paris')).toBeTruthy();
    expect(getByTestId('data-table-row-3')).toBeTruthy();
  });

  it('should forward the ref and let consumer accessibility props win', () => {
    const ref = React.createRef<View>();
    const { getByTestId } = render(
      <DataTable ref={ref} columns={columns} data={data} accessibilityRole="list" accessibilityLabel="People" />,
    );

    expect(ref.current).toBeInstanceOf(View);
    expect(getByTestId('data-table').props.accessibilityLabel).toBe('People');
    expect(getByTestId('data-table').props.accessibilityRole).toBe('list');
    expect(getByTestId('data-table').props.role).toBeUndefined();
  });

  it('should render custom cells with the value, the row and the index', () => {
    const render$ = jest.fn((value: unknown, row: Person) => <RnText>{`${row.name}:${String(value)}`}</RnText>);
    const { getByText } = render(<DataTable columns={[{ key: 'age', title: 'Age', render: render$ }]} data={data} />);

    expect(getByText('Charlie:35')).toBeTruthy();
    expect(render$).toHaveBeenCalledWith(35, data[0], 0);
  });

  it('should show the empty text when there are no rows', () => {
    const { getByTestId, getByText, rerender } = render(<DataTable columns={columns} data={[]} />);
    expect(getByText('No data')).toBeTruthy();
    expect(getByTestId('data-table-empty').props.accessibilityLiveRegion).toBe('polite');

    rerender(<DataTable columns={columns} data={[]} emptyText="Nothing to show" />);
    expect(getByText('Nothing to show')).toBeTruthy();
  });

  it('should cycle the sort ascending, descending and off, and report it', () => {
    const onSortChange = jest.fn();
    const utils = render(<DataTable columns={columns} data={data} onSortChange={onSortChange} />);
    const { getByTestId } = utils;

    expect(renderedNames(utils)).toEqual(['Charlie', 'alice', 'Bob', 'Dave', 'Eve']);

    fireEvent.press(getByTestId('data-table-header-name'));
    expect(onSortChange).toHaveBeenLastCalledWith({ key: 'name', direction: 'asc' });
    expect(renderedNames(utils)).toEqual(['alice', 'Bob', 'Charlie', 'Dave', 'Eve']);
    expect(getByTestId('data-table-header-name').props.accessibilityLabel).toBe('Name, sorted ascending');

    fireEvent.press(getByTestId('data-table-header-name'));
    expect(onSortChange).toHaveBeenLastCalledWith({ key: 'name', direction: 'desc' });
    expect(renderedNames(utils)).toEqual(['Eve', 'Dave', 'Charlie', 'Bob', 'alice']);
    expect(getByTestId('data-table-header-name').props.accessibilityLabel).toBe('Name, sorted descending');

    fireEvent.press(getByTestId('data-table-header-name'));
    expect(onSortChange).toHaveBeenLastCalledWith(null);
    expect(renderedNames(utils)).toEqual(['Charlie', 'alice', 'Bob', 'Dave', 'Eve']);
    expect(getByTestId('data-table-header-name').props.accessibilityLabel).toBe('Name');
  });

  it('should sort numbers numerically and put empty cells last', () => {
    const utils = render(<DataTable columns={columns} data={data} defaultSort={{ key: 'age', direction: 'asc' }} />);
    expect(renderedNames(utils)).toEqual(['Dave', 'alice', 'Charlie', 'Bob', 'Eve']);

    utils.rerender(
      <DataTable
        columns={columns}
        data={data}
        defaultSort={{ key: 'city', direction: 'asc' }}
        sort={{ key: 'city', direction: 'asc' }}
      />,
    );
    expect(renderedNames(utils)[4]).toBe('Bob');
    utils.rerender(<DataTable columns={columns} data={data} sort={{ key: 'city', direction: 'desc' }} />);
    expect(renderedNames(utils)[4]).toBe('Bob');
  });

  it('should support a controlled sort, a custom comparator and manual sorting', () => {
    const onSortChange = jest.fn();
    const comparator = jest.fn((a: Person, b: Person) => a.name.length - b.name.length);
    const utils = render(
      <DataTable
        columns={[{ key: 'name', title: 'Name', sortable: true, sortComparator: comparator }]}
        data={data}
        sort={{ key: 'name', direction: 'asc' }}
        onSortChange={onSortChange}
      />,
    );
    expect(renderedNames(utils)[0]).toBe('Bob');

    fireEvent.press(utils.getByTestId('data-table-header-name'));
    expect(onSortChange).toHaveBeenCalledWith({ key: 'name', direction: 'desc' });
    expect(renderedNames(utils)[0]).toBe('Bob');

    utils.rerender(<DataTable columns={columns} data={data} manualSorting sort={{ key: 'name', direction: 'asc' }} />);
    expect(renderedNames(utils)).toEqual(['Charlie', 'alice', 'Bob', 'Dave', 'Eve']);
  });

  it('should select rows, report the keys and rows, and select every row with the header checkbox', () => {
    const onSelectionChange = jest.fn();
    const { getByTestId } = render(<DataTable columns={columns} data={data} selectable onSelectionChange={onSelectionChange} />);

    expect(getByTestId('data-table-select-all').props.accessibilityRole).toBe('checkbox');
    expect(getByTestId('data-table-select-all').props.accessibilityState).toEqual({ checked: false, disabled: false });

    fireEvent.press(getByTestId('data-table-select-2'));
    expect(onSelectionChange).toHaveBeenLastCalledWith([2], [data[1]]);
    expect(getByTestId('data-table-select-2').props.accessibilityState).toEqual({ checked: true, disabled: false });
    expect(getByTestId('data-table-select-all').props.accessibilityState).toEqual({ checked: 'mixed', disabled: false });

    fireEvent.press(getByTestId('data-table-select-all'));
    expect(onSelectionChange).toHaveBeenLastCalledWith([2, 1, 3, 4, 5], expect.any(Array));
    expect(getByTestId('data-table-select-all').props.accessibilityState).toEqual({ checked: true, disabled: false });

    fireEvent.press(getByTestId('data-table-select-all'));
    expect(onSelectionChange).toHaveBeenLastCalledWith([], []);

    fireEvent.press(getByTestId('data-table-select-1'));
    fireEvent.press(getByTestId('data-table-select-1'));
    expect(onSelectionChange).toHaveBeenLastCalledWith([], []);
  });

  it('should support controlled selectedKeys and default selected keys', () => {
    const onSelectionChange = jest.fn();
    const { getByTestId, rerender } = render(
      <DataTable columns={columns} data={data} selectable selectedKeys={[3]} onSelectionChange={onSelectionChange} />,
    );
    expect(getByTestId('data-table-select-3').props.accessibilityState).toEqual({ checked: true, disabled: false });

    fireEvent.press(getByTestId('data-table-select-1'));
    expect(onSelectionChange).toHaveBeenCalledWith([3, 1], [data[0], data[2]]);
    expect(getByTestId('data-table-select-1').props.accessibilityState).toEqual({ checked: false, disabled: false });

    rerender(<DataTable columns={columns} data={data} selectable defaultSelectedKeys={[1]} />);
    expect(getByTestId('data-table-select-3').props.accessibilityState).toEqual({ checked: true, disabled: false });
  });

  it('should tint the selected rows with the theme in material design and iOS fill in iOS design', () => {
    const { getByTestId, rerender } = render(<DataTable columns={columns} data={data} selectable defaultSelectedKeys={[1]} />);
    expect(flat(getByTestId('data-table-row-1')).backgroundColor).toBe(primary[50]);
    expect(flat(getByTestId('data-table-header')).backgroundColor).toBe(gray[100]);

    rerender(<DataTable columns={columns} data={data} selectable defaultSelectedKeys={[1]} design="ios" />);
    expect(flat(getByTestId('data-table-row-1')).backgroundColor).toBe('rgba(118,118,128,0.12)');
    expect(flat(getByTestId('data-table-header')).backgroundColor).toBe('#F2F2F7');
  });

  it('should use keyExtractor and make rows pressable with onRowPress', () => {
    const onRowPress = jest.fn();
    const { getByTestId } = render(
      <DataTable columns={columns} data={data} keyExtractor={row => `p-${row.id}`} onRowPress={onRowPress} />,
    );

    expect(getByTestId('data-table-row-p-2').props.accessibilityRole).toBe('button');
    fireEvent.press(getByTestId('data-table-row-p-2'));
    expect(onRowPress).toHaveBeenCalledWith(data[1], 1);
  });

  it('should paginate the rows and report the page', () => {
    const onPageChange = jest.fn();
    const { getByTestId, getByText, queryByTestId } = render(
      <DataTable columns={columns} data={data} pageSize={2} onPageChange={onPageChange} />,
    );

    expect(getByTestId('data-table-range').props.children).toBe('1–2 of 5');
    expect(getByTestId('data-table-row-2')).toBeTruthy();
    expect(queryByTestId('data-table-row-3')).toBeNull();

    fireEvent(getByText('2'), 'press', { nativeEvent: { locationX: 0, locationY: 0 } });
    expect(onPageChange).toHaveBeenCalledWith(2);
    expect(getByTestId('data-table-range').props.children).toBe('3–4 of 5');
    expect(getByTestId('data-table-row-3')).toBeTruthy();
    expect(queryByTestId('data-table-row-1')).toBeNull();
  });

  it('should support a controlled page, clamp it and customise the range label', () => {
    const { getByTestId } = render(
      <DataTable
        columns={columns}
        data={data}
        pageSize={2}
        page={9}
        rangeLabel={({ start, end, total }) => `${start}-${end}/${total}`}
      />,
    );

    expect(getByTestId('data-table-range').props.children).toBe('5-5/5');
    expect(getByTestId('data-table-row-5')).toBeTruthy();
  });

  it('should only select the rows of the current page with the header checkbox', () => {
    const onSelectionChange = jest.fn();
    const { getByTestId } = render(
      <DataTable columns={columns} data={data} pageSize={2} selectable onSelectionChange={onSelectionChange} />,
    );

    fireEvent.press(getByTestId('data-table-select-all'));
    expect(onSelectionChange).toHaveBeenLastCalledWith([1, 2], [data[0], data[1]]);
  });

  it('should not render a footer without pageSize or without rows', () => {
    const { queryByTestId, rerender } = render(<DataTable columns={columns} data={data} />);
    expect(queryByTestId('data-table-footer')).toBeNull();

    rerender(<DataTable columns={columns} data={[]} pageSize={5} />);
    expect(queryByTestId('data-table-footer')).toBeNull();
  });

  it('should size the columns and align them with logical start/end', () => {
    const { getByTestId } = render(<DataTable columns={columns} data={data} />);

    expect(flat(getByTestId('data-table-header-age')).width).toBe(80);
    expect(flat(getByTestId('data-table-header-name')).minWidth).toBe(120);
    expect(flat(getByTestId('data-table-header-name')).flex).toBe(1);
    expect(flat(getByTestId('data-table-cell-1-age')).alignItems).toBe('flex-end');
    expect(flat(getByTestId('data-table-cell-1-name')).alignItems).toBe('flex-start');
  });

  it('should scroll horizontally', () => {
    const { UNSAFE_getByType } = render(<DataTable columns={columns} data={data} />);
    const { ScrollView } = jest.requireActual('react-native');

    expect(UNSAFE_getByType(ScrollView).props.horizontal).toBe(true);
  });

  it('should use smaller rows when dense', () => {
    const { getByTestId, rerender } = render(<DataTable columns={columns} data={data} />);
    expect(flat(getByTestId('data-table-row-1')).minHeight).toBe(52);

    rerender(<DataTable columns={columns} data={data} dense />);
    expect(flat(getByTestId('data-table-row-1')).minHeight).toBe(40);
  });

  it('should render the iOS look', () => {
    const { getByTestId, getByText } = render(
      <DataTable columns={columns} data={data} design="ios" defaultSort={{ key: 'name', direction: 'asc' }} />,
    );

    expect(flat(getByTestId('data-table')).backgroundColor).toBe('#FFFFFF');
    expect(flat(getByText('Name')).color).toBe('#007AFF');
    expect(flat(getByText('Charlie')).color).toBe('#000000');
  });
});
