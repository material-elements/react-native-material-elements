import React from 'react';
import { Text } from 'react-native';
import { Button, Rating, RatingIconRenderProps } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const renderHeart = ({ size, color }: RatingIconRenderProps) => (
  <Text style={{ fontSize: size, lineHeight: size, color }}>♥</Text>
);

const RatingScreen = () => {
  const [basic, setBasic] = React.useState(3);
  const [changes, setChanges] = React.useState(0);
  const [half, setHalf] = React.useState(2.5);
  const [clearable, setClearable] = React.useState(2);
  const [small, setSmall] = React.useState(1);
  const [large, setLarge] = React.useState(4);
  const [ten, setTen] = React.useState(7);
  const [hearts, setHearts] = React.useState(3);
  const [colored, setColored] = React.useState(4);
  const [readOnlyChanges, setReadOnlyChanges] = React.useState(0);
  const [disabledChanges, setDisabledChanges] = React.useState(0);

  const reset = () => {
    setBasic(3);
    setChanges(0);
    setHalf(2.5);
    setClearable(2);
    setReadOnlyChanges(0);
    setDisabledChanges(0);
  };

  return (
    <GalleryScreen id="rating" title="Rating">
      <Section title="Basic" description="Press a star to rate. Five whole stars, controlled value.">
        <Rating
          testID="rating-basic"
          value={basic}
          onChange={value => {
            setBasic(value);
            setChanges(count => count + 1);
          }}
        />
        <Readout label="Rating" value={basic} testID="rating-basic-value" />
        <Readout label="Changes" value={changes} testID="rating-basic-changes" />
        <Button testID="rating-reset" label="Reset" variation="outlined" onPress={reset} />
      </Section>

      <Section title="Half stars" description="precision 0.5: the left half of a star selects half a star.">
        <Rating testID="rating-half" value={half} precision={0.5} onChange={setHalf} />
        <Readout label="Rating" value={half} testID="rating-half-value" />
      </Section>

      <Section title="Allow clear" description="Pressing the current rating again resets it to 0.">
        <Rating testID="rating-clear" value={clearable} allowClear onChange={setClearable} />
        <Readout label="Rating" value={clearable} testID="rating-clear-value" />
      </Section>

      <Section title="Sizes and count">
        <Rating testID="rating-size-small" size={20} value={small} onChange={setSmall} />
        <Readout label="Small" value={small} testID="rating-size-small-value" />
        <Rating testID="rating-size-large" size={44} value={large} onChange={setLarge} />
        <Readout label="Large" value={large} testID="rating-size-large-value" />
        <Rating testID="rating-ten" size={24} gap={2} max={10} value={ten} onChange={setTen} />
        <Readout label="Out of 10" value={ten} testID="rating-ten-value" />
      </Section>

      <Section title="Custom icons and colors">
        <Rating
          testID="rating-hearts"
          value={hearts}
          color="#E53935"
          emptyColor="#BDBDBD"
          icon={renderHeart}
          emptyIcon={renderHeart}
          onChange={setHearts}
        />
        <Readout label="Hearts" value={hearts} testID="rating-hearts-value" />
        <Rating testID="rating-colored" value={colored} color="#00897B" emptyColor="#B2DFDB" onChange={setColored} />
        <Readout label="Colored" value={colored} testID="rating-colored-value" />
      </Section>

      <Section title="Read only and disabled" description="Neither of them reacts to presses.">
        <Rating
          testID="rating-readonly"
          readOnly
          defaultValue={3.5}
          precision={0.5}
          onChange={() => setReadOnlyChanges(c => c + 1)}
        />
        <Readout label="Read only changes" value={readOnlyChanges} testID="rating-readonly-changes" />
        <Rating testID="rating-disabled" disabled defaultValue={2} onChange={() => setDisabledChanges(c => c + 1)} />
        <Readout label="Disabled changes" value={disabledChanges} testID="rating-disabled-changes" />
      </Section>
    </GalleryScreen>
  );
};

export default RatingScreen;
