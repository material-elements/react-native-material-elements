import React from 'react';
import { DataTable, DataTableColumn, DataTableKey, DataTableSort, Text } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type Employee = { id: number; name: string; role: string; salary: number; active: boolean };

const EMPLOYEES: Employee[] = [
  { id: 1, name: 'Charlie Brown', role: 'Designer', salary: 72000, active: true },
  { id: 2, name: 'alice Smith', role: 'Engineer', salary: 98000, active: true },
  { id: 3, name: 'Bob Jones', role: 'Manager', salary: 110000, active: false },
  { id: 4, name: 'Dave Wilson', role: 'Engineer', salary: 87000, active: true },
  { id: 5, name: 'Eve Davis', role: 'Analyst', salary: 64000, active: false },
  { id: 6, name: 'Frank Moore', role: 'Designer', salary: 69000, active: true },
  { id: 7, name: 'Grace Hall', role: 'Engineer', salary: 105000, active: true },
];

const COLUMNS: DataTableColumn<Employee>[] = [
  { key: 'name', title: 'Name', sortable: true, width: 160 },
  { key: 'role', title: 'Role', sortable: true, width: 120 },
  {
    key: 'salary',
    title: 'Salary',
    sortable: true,
    align: 'end',
    width: 110,
    render: value => `$${Number(value).toLocaleString('en-US')}`,
  },
  {
    key: 'active',
    title: 'Status',
    align: 'center',
    width: 110,
    render: (_value, row) => <Text>{row.active ? 'Active' : 'Away'}</Text>,
  },
];

const describeSort = (sort: DataTableSort | null) => (sort ? `${sort.key} ${sort.direction}` : 'none');

const DataTableScreen = () => {
  const [sort, setSort] = React.useState<DataTableSort | null>(null);
  const [sortChanges, setSortChanges] = React.useState(0);

  const [selected, setSelected] = React.useState<DataTableKey[]>([2]);

  const [page, setPage] = React.useState(1);

  const [pressed, setPressed] = React.useState('none');

  return (
    <GalleryScreen id="data-table" title="DataTable">
      <Section
        title="Sortable"
        description="press a header: ascending, descending, unsorted. Scroll horizontally on narrow screens">
        <DataTable
          testID="data-table-sortable"
          columns={COLUMNS}
          data={EMPLOYEES.slice(0, 5)}
          onSortChange={next => {
            setSort(next);
            setSortChanges(count => count + 1);
          }}
        />
        <Readout label="Sort" value={describeSort(sort)} testID="data-table-sortable-sort" />
        <Readout label="Sort changes" value={sortChanges} testID="data-table-sortable-changes" />
      </Section>

      <Section title="Selectable" description="controlled selectedKeys, the header checkbox selects every row">
        <DataTable
          testID="data-table-selectable"
          columns={COLUMNS}
          data={EMPLOYEES.slice(0, 4)}
          selectable
          selectedKeys={selected}
          onSelectionChange={keys => setSelected(keys)}
        />
        <Readout
          label="Selected keys"
          value={selected.length === 0 ? 'none' : selected.join(',')}
          testID="data-table-selectable-keys"
        />
      </Section>

      <Section title="Pagination" description="three rows per page">
        <DataTable
          testID="data-table-paginated"
          columns={COLUMNS}
          data={EMPLOYEES}
          pageSize={3}
          page={page}
          onPageChange={setPage}
          defaultSort={{ key: 'salary', direction: 'desc' }}
        />
        <Readout label="Page" value={page} testID="data-table-paginated-page" />
      </Section>

      <Section title="Pressable rows" description="onRowPress, dense rows">
        <DataTable
          testID="data-table-rows"
          columns={COLUMNS.slice(0, 3)}
          data={EMPLOYEES.slice(0, 3)}
          dense
          onRowPress={row => setPressed(row.name)}
        />
        <Readout label="Pressed row" value={pressed} testID="data-table-rows-pressed" />
      </Section>

      <Section title="Empty" description="emptyText is shown when there are no rows">
        <DataTable testID="data-table-empty" columns={COLUMNS} data={[]} emptyText="No employees found" />
      </Section>
    </GalleryScreen>
  );
};

export default DataTableScreen;
