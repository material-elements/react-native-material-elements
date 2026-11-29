import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Pagination } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type PaginationProps = React.ComponentProps<typeof Pagination>;

interface DemoProps {
  /** Section id: the items are `pagination-<id>-item-<page>`, the readouts `pagination-<id>-page` / `-changes` */
  id: string;
  title: string;
  description?: string;
  count: number;
  initialPage?: number;
  paginationProps?: Partial<PaginationProps>;
  withArrows?: boolean;
}

const Demo = ({ id, title, description, count, initialPage = 1, paginationProps, withArrows }: DemoProps) => {
  const [page, setPage] = React.useState(initialPage);
  const [changes, setChanges] = React.useState(0);

  const goTo = (next: number) => {
    setPage(Math.min(count, Math.max(1, next)));
  };

  return (
    <Section title={title} description={description}>
      <Pagination
        count={count}
        activeCount={page}
        paginationItemProps={{ testID: `pagination-${id}-item` }}
        onPageChange={(_, nextPage) => {
          setPage(nextPage);
          setChanges(value => value + 1);
        }}
        {...paginationProps}
      />
      {withArrows ? (
        <View style={styles.row}>
          <Button
            testID={`pagination-${id}-prev`}
            label="Previous"
            variation="outlined"
            size="small"
            onPress={() => goTo(page - 1)}
          />
          <Button
            testID={`pagination-${id}-next`}
            label="Next"
            variation="outlined"
            size="small"
            onPress={() => goTo(page + 1)}
          />
        </View>
      ) : null}
      <Readout label="Page" value={page} testID={`pagination-${id}-page`} />
      <Readout label="Page presses" value={changes} testID={`pagination-${id}-changes`} />
    </Section>
  );
};

const PaginationScreen = () => (
  <GalleryScreen id="pagination" title="Pagination">
    <Demo
      id="basic"
      title="Basic"
      description="10 pages, the dots collapse the hidden pages; Previous / Next drive activeCount"
      count={10}
      withArrows
    />
    <Demo id="short" title="Few pages" description="every page is shown" count={5} initialPage={3} />
    <Demo
      id="outlined"
      title="Outlined"
      description="a border around every item"
      count={5}
      paginationProps={{ variant: 'outlined' }}
    />
    <Demo id="rounded" title="Rounded error items" count={5} paginationProps={{ color: 'error', itemShape: 'rounded' }} />
    <Demo id="primary" title="Primary and outlined" count={5} paginationProps={{ color: 'primary', variant: 'outlined' }} />
    <Demo id="long" title="Many pages" description="starts in the middle" count={20} initialPage={10} />
    <Demo id="disabled" title="Disabled" count={5} paginationProps={{ disabled: true }} />
  </GalleryScreen>
);

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8 },
});

export default PaginationScreen;
