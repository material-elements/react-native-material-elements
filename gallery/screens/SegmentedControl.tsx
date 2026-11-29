import React from 'react';
import { SegmentedControl, Text } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const PERIODS = ['Day', 'Week', 'Month'];
const MAIL = ['Inbox', 'Sent', 'Drafts', 'Spam'];
const VIEWS = [
  { title: 'List', startIcon: <Text>☰</Text> },
  { title: 'Grid', startIcon: <Text>▦</Text> },
  { title: 'Map', endIcon: <Text>⌖</Text> },
];
const LONG = ['A rather long segment title', 'Short', 'Another long title here'];
const NUMBERS = [1, 2, 3, 4, 5];

interface DemoProps {
  /** Section id: the segments are `segmented-control-<id>-<index>`, the readouts `segmented-control-<id>-index` / `-title` */
  id: string;
  title: string;
  description?: string;
  data: Array<string | number | { title: string }>;
  initialIndex?: number;
  segmentProps?: Partial<React.ComponentProps<typeof SegmentedControl>>;
}

const titleOf = (entry: string | number | { title: string }) => (typeof entry === 'object' ? entry.title : String(entry));

const Demo = ({ id, title, description, data, initialIndex = 0, segmentProps }: DemoProps) => {
  const [index, setIndex] = React.useState(initialIndex);

  return (
    <Section title={title} description={description}>
      <SegmentedControl
        testID={`segmented-control-${id}`}
        segmentedControlItemTestId={`segmented-control-${id}`}
        data={data}
        selectedIndex={index}
        onChange={(_, nextIndex) => setIndex(nextIndex)}
        {...segmentProps}
      />
      <Readout label="Selected index" value={index} testID={`segmented-control-${id}-index`} />
      <Readout label="Selected title" value={titleOf(data[index])} testID={`segmented-control-${id}-title`} />
    </Section>
  );
};

const SegmentedControlScreen = () => (
  <GalleryScreen id="segmented-control" title="SegmentedControl">
    <Demo id="basic" title="Basic" description="three text segments" data={PERIODS} />
    <Demo id="preselected" title="Preselected" description="starts on the last segment" data={PERIODS} initialIndex={2} />
    <Demo id="two" title="Two segments" data={['On', 'Off']} />
    <Demo id="many" title="Four segments" data={MAIL} initialIndex={1} />
    <Demo id="icons" title="With icons" description="start and end icons" data={VIEWS} />
    <Demo id="numbers" title="Numbers" description="the data can be numbers" data={NUMBERS} />
    <Demo id="long" title="Long titles" data={LONG} />
    <Demo
      id="custom"
      title="Custom text style"
      description="bold labels"
      data={PERIODS}
      segmentProps={{ segmentTextStyle: { fontWeight: '700' } }}
    />
  </GalleryScreen>
);

export default SegmentedControlScreen;
