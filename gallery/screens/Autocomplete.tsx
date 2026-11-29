import React from 'react';
import { Autocomplete } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type Country = { label: string; code: string };

const FRUITS = ['Apple', 'Apricot', 'Banana', 'Blueberry', 'Cherry', 'Grape', 'Mango', 'Orange', 'Peach', 'Pear'];
const COUNTRIES: Country[] = [
  { label: 'India', code: 'IN' },
  { label: 'Indonesia', code: 'ID' },
  { label: 'Iceland', code: 'IS' },
  { label: 'Ireland', code: 'IE' },
  { label: 'Italy', code: 'IT' },
];

const LOADING_DELAY = 800;

const AutocompleteScreen = () => {
  const [selected, setSelected] = React.useState('none');
  const [selections, setSelections] = React.useState(0);

  const [controlledValue, setControlledValue] = React.useState<string | null>(null);
  const [controlledText, setControlledText] = React.useState('');

  const [country, setCountry] = React.useState('none');

  const [freeText, setFreeText] = React.useState('');
  const [submitted, setSubmitted] = React.useState('none');

  const [remoteText, setRemoteText] = React.useState('');
  const [remoteOptions, setRemoteOptions] = React.useState<string[]>([]);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (!remoteText) {
      setRemoteOptions([]);
      return undefined;
    }
    setLoading(true);
    const timer = setTimeout(() => {
      setRemoteOptions(FRUITS.filter(fruit => fruit.toLowerCase().includes(remoteText.toLowerCase())));
      setLoading(false);
    }, LOADING_DELAY);
    return () => clearTimeout(timer);
  }, [remoteText]);

  return (
    <GalleryScreen id="autocomplete" title="Autocomplete">
      <Section title="Basic" description="type to filter, press a suggestion to select it">
        <Autocomplete
          testID="autocomplete-basic"
          placeholder="Fruit"
          options={FRUITS}
          onSelect={option => {
            setSelected(option);
            setSelections(count => count + 1);
          }}
        />
        <Readout label="Selected" value={selected} testID="autocomplete-basic-selected" />
        <Readout label="Selections" value={selections} testID="autocomplete-basic-selections" />
      </Section>

      <Section title="Controlled" description="value and inputValue are owned by the screen">
        <Autocomplete
          testID="autocomplete-controlled"
          placeholder="Fruit"
          options={FRUITS}
          value={controlledValue}
          inputValue={controlledText}
          onInputChange={text => setControlledText(text)}
          onChange={option => setControlledValue(option)}
        />
        <Readout label="Value" value={controlledValue ?? 'none'} testID="autocomplete-controlled-value" />
        <Readout label="Text" value={controlledText === '' ? '(empty)' : controlledText} testID="autocomplete-controlled-text" />
      </Section>

      <Section title="Object options" description="getOptionLabel and getOptionKey, the label is searched">
        <Autocomplete<Country>
          testID="autocomplete-objects"
          placeholder="Country"
          options={COUNTRIES}
          getOptionLabel={option => `${option.label} (${option.code})`}
          getOptionKey={option => option.code}
          onSelect={option => setCountry(option.code)}
        />
        <Readout label="Selected code" value={country} testID="autocomplete-objects-selected" />
      </Section>

      <Section title="Free solo" description="any text is allowed, submit from the keyboard">
        <Autocomplete
          testID="autocomplete-free-solo"
          placeholder="Favorite fruit"
          options={FRUITS}
          freeSolo
          inputValue={freeText}
          onInputChange={text => setFreeText(text)}
          onSubmit={text => setSubmitted(text)}
        />
        <Readout label="Submitted" value={submitted} testID="autocomplete-free-solo-submitted" />
      </Section>

      <Section title="Loading" description="the options arrive after a delay, filtering is left to the source">
        <Autocomplete
          testID="autocomplete-loading"
          placeholder="Search fruit"
          options={remoteOptions}
          loading={loading}
          filterOptions={options => options}
          inputValue={remoteText}
          onInputChange={text => setRemoteText(text)}
          noOptionsText="Type to search"
        />
        <Readout label="Loading" value={loading} testID="autocomplete-loading-state" />
      </Section>

      <Section title="No options text">
        <Autocomplete testID="autocomplete-empty" placeholder="Try typing zzz" options={FRUITS} noOptionsText="No fruit found" />
      </Section>

      <Section title="Disabled">
        <Autocomplete testID="autocomplete-disabled" placeholder="Disabled" options={FRUITS} disabled defaultValue="Apple" />
      </Section>
    </GalleryScreen>
  );
};

export default AutocompleteScreen;
