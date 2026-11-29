import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, DropDown, Text } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type Selection = Array<{ id: string }>;

const FRUITS = [
  { id: '1', title: 'Apple' },
  { id: '2', title: 'Banana' },
  { id: '3', title: 'Cherry' },
  { id: '4', title: 'Date' },
  { id: '5', title: 'Elderberry' },
  { id: '6', title: 'Fig' },
];

const titleOf = (items: Selection) =>
  items.length ? items.map(item => FRUITS.find(fruit => fruit.id === item.id)?.title).join(',') : 'none';

// `DropDown` does not forward its own `listItemTestId` prop to the list, it is passed through `listContainerProps` instead
// (the type of `listContainerProps` also requires `data`)
const ids = (id: string) => ({
  inputWrapperTouchableOpacityTestId: `drop-down-${id}`,
  dropDownInputTestId: `drop-down-${id}-input`,
  listContainerProps: { data: FRUITS, testID: `drop-down-${id}-list`, listItemTestId: `drop-down-${id}-item` },
});

const Glyph = ({ char }: { char: string }) => <Text>{char}</Text>;

const DropDownScreen = () => {
  const [basic, setBasic] = React.useState<Selection>([]);
  const [opened, setOpened] = React.useState(0);
  const [filled, setFilled] = React.useState<Selection>([]);
  const [icon, setIcon] = React.useState<Selection>([]);
  const [multi, setMulti] = React.useState<Selection>([]);
  const [controlled, setControlled] = React.useState<Selection>([FRUITS[1]]);

  return (
    <GalleryScreen id="drop-down" title="DropDown">
      <Section title="Basic" description="single selection, the list closes when an item is pressed">
        <DropDown
          {...ids('basic')}
          data={FRUITS}
          placeholder="Choose a fruit"
          onDropDownClicked={() => setOpened(count => count + 1)}
          onItemClicked={setBasic}
        />
        <Readout label="Selected" value={titleOf(basic)} testID="drop-down-basic-selected" />
        <Readout label="Input pressed" value={opened} testID="drop-down-basic-opened" />
      </Section>

      <Section title="Filled with adornments" description="heading, sub heading, adornments and a highlighted item">
        <DropDown
          {...ids('filled')}
          data={FRUITS}
          variation="filled"
          placeholder="Filled input"
          heading="Fruits"
          subHeading="Pick your favorite"
          inputStartAdornment={<Glyph char="🍎" />}
          listItemEndAdornment={<Glyph char="›" />}
          displaySelectedAdornment
          onItemClicked={setFilled}
        />
        <Readout label="Selected" value={titleOf(filled)} testID="drop-down-filled-selected" />
      </Section>

      <Section title="Icon input">
        <DropDown {...ids('icon')} data={FRUITS} variation="icon" placeholder="Icon input" onItemClicked={setIcon} />
        <Readout label="Selected" value={titleOf(icon)} testID="drop-down-icon-selected" />
      </Section>

      <Section title="Multiple selection with search" description="the list stays open, filter the options by title">
        <DropDown
          {...ids('multi')}
          data={FRUITS}
          multiselect
          multiselectMessage="Fruits selected"
          search
          searchPlaceholder="Search fruits"
          searchProps={{ testID: 'drop-down-multi-search' }}
          placeholder="Choose fruits"
          onItemClicked={setMulti}
        />
        <Readout label="Selected" value={titleOf(multi)} testID="drop-down-multi-selected" />
        <Readout label="Count" value={multi.length} testID="drop-down-multi-count" />
      </Section>

      <Section title="Controlled" description="the selection is owned by the screen">
        <DropDown {...ids('controlled')} data={FRUITS} selectedListItems={controlled} onItemClicked={setControlled} />
        <View style={styles.row}>
          <Button
            testID="drop-down-controlled-cherry"
            label="Select Cherry"
            variation="outlined"
            size="small"
            onPress={() => setControlled([FRUITS[2]])}
          />
          <Button
            testID="drop-down-controlled-clear"
            label="Clear"
            variation="outlined"
            size="small"
            onPress={() => setControlled([])}
          />
        </View>
        <Readout label="Selected" value={titleOf(controlled)} testID="drop-down-controlled-selected" />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8 },
});

export default DropDownScreen;
