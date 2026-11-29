import React from 'react';
import { Button, SearchBar } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const SearchBarScreen = () => {
  const [basic, setBasic] = React.useState('');
  const [submitted, setSubmitted] = React.useState('none');
  const [basicClears, setBasicClears] = React.useState(0);

  const [withCancel, setWithCancel] = React.useState('');
  const [cancels, setCancels] = React.useState(0);
  const [cancelClears, setCancelClears] = React.useState(0);

  const [uncontrolled, setUncontrolled] = React.useState('hello');

  const [loading, setLoading] = React.useState(false);
  const [loadingText, setLoadingText] = React.useState('');

  return (
    <GalleryScreen id="search-bar" title="SearchBar">
      <Section title="Controlled" description="type, submit with the search key and clear with the cross">
        <SearchBar
          testID="search-bar-basic"
          placeholder="Search songs"
          value={basic}
          onChangeText={setBasic}
          onSubmit={text => setSubmitted(text)}
          onClear={() => setBasicClears(count => count + 1)}
        />
        <Readout label="Text" value={basic === '' ? '(empty)' : basic} testID="search-bar-basic-text" />
        <Readout label="Submitted" value={submitted} testID="search-bar-basic-submitted" />
        <Readout label="Clear presses" value={basicClears} testID="search-bar-basic-clears" />
      </Section>

      <Section title="With cancel button" description="showCancelButton: the Cancel button slides in on focus">
        <SearchBar
          testID="search-bar-cancel"
          placeholder="Search the catalog"
          showCancelButton
          value={withCancel}
          onChangeText={setWithCancel}
          onCancel={() => setCancels(count => count + 1)}
          onClear={() => setCancelClears(count => count + 1)}
        />
        <Readout label="Text" value={withCancel === '' ? '(empty)' : withCancel} testID="search-bar-cancel-text" />
        <Readout label="Cancel presses" value={cancels} testID="search-bar-cancel-cancels" />
        <Readout label="Clear presses" value={cancelClears} testID="search-bar-cancel-clears" />
      </Section>

      <Section title="Uncontrolled" description="defaultValue, the text is read from onChangeText">
        <SearchBar
          testID="search-bar-uncontrolled"
          placeholder="Uncontrolled"
          defaultValue="hello"
          onChangeText={setUncontrolled}
        />
        <Readout label="Text" value={uncontrolled === '' ? '(empty)' : uncontrolled} testID="search-bar-uncontrolled-text" />
      </Section>

      <Section title="Loading" description="the spinner animates forever, so it is off by default to keep e2e idle">
        <SearchBar
          testID="search-bar-loading"
          placeholder="Search the catalog"
          loading={loading}
          value={loadingText}
          onChangeText={setLoadingText}
        />
        <Button
          testID="search-bar-loading-toggle"
          label={loading ? 'Stop loading' : 'Start loading'}
          variation="outlined"
          size="small"
          onPress={() => setLoading(value => !value)}
        />
        <Readout label="Loading" value={loading ? 'on' : 'off'} testID="search-bar-loading-value" />
        <Readout label="Text" value={loadingText === '' ? '(empty)' : loadingText} testID="search-bar-loading-text" />
      </Section>

      <Section title="Disabled" description="not editable, no clear button">
        <SearchBar testID="search-bar-disabled" placeholder="Disabled" defaultValue="Can't edit" disabled />
      </Section>
    </GalleryScreen>
  );
};

export default SearchBarScreen;
