import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Link, Text } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type LinkVariant = 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning' | 'gray' | 'lightGray';

const VARIANTS: LinkVariant[] = ['primary', 'secondary', 'success', 'error', 'info', 'warning', 'gray', 'lightGray'];

interface DemoProps {
  /** Section id, the readouts are `link-<id>-last` and `link-<id>-count` */
  id: string;
  title: string;
  description?: string;
  children: (press: (key: string) => () => void) => React.ReactNode;
}

/** The links override `onPress` with a counter, so no URL is ever opened. */
const Demo = ({ id, title, description, children }: DemoProps) => {
  const [last, setLast] = React.useState('none');
  const [count, setCount] = React.useState(0);

  const press = (key: string) => () => {
    setLast(key);
    setCount(value => value + 1);
  };

  return (
    <Section title={title} description={description}>
      {children(press)}
      <Readout label="Last pressed" value={last} testID={`link-${id}-last`} />
      <Readout label="Presses" value={count} testID={`link-${id}-count`} />
    </Section>
  );
};

const LinkScreen = () => (
  <GalleryScreen id="link" title="Link">
    <Demo id="basic" title="Basic" description="onPress replaces opening the href">
      {press => (
        <View style={styles.column}>
          <Link testID="link-basic" href="https://example.com" onPress={press('basic')}>
            Read the documentation
          </Link>
          <Link testID="link-no-href" onPress={press('no-href')}>
            Link without href
          </Link>
        </View>
      )}
    </Demo>

    <Demo id="inline" title="Inside a sentence">
      {press => (
        <Text>
          By continuing you agree to the{' '}
          <Link testID="link-inline-terms" onPress={press('terms')}>
            Terms
          </Link>{' '}
          and the{' '}
          <Link testID="link-inline-privacy" onPress={press('privacy')}>
            Privacy Policy
          </Link>
          .
        </Text>
      )}
    </Demo>

    <Demo id="variants" title="Variants" description="the theme color of the link">
      {press => (
        <View style={styles.wrap}>
          {VARIANTS.map(variant => (
            <Link key={variant} testID={`link-variant-${variant}`} variant={variant} onPress={press(variant)}>
              {variant}
            </Link>
          ))}
        </View>
      )}
    </Demo>

    <Demo id="style" title="Underline and color">
      {press => (
        <View style={styles.column}>
          <Link testID="link-underline" underline onPress={press('underline')}>
            Always underlined
          </Link>
          <Link testID="link-no-underline" underline={false} onPress={press('no-underline')}>
            Never underlined
          </Link>
          <Link testID="link-custom-color" color="#6200ee" onPress={press('custom-color')}>
            Custom color
          </Link>
        </View>
      )}
    </Demo>

    <Demo id="typography" title="Typography" description="the variation of the Text">
      {press => (
        <View style={styles.column}>
          <Link testID="link-body1" variation="body1" onPress={press('body1')}>
            Body 1 link
          </Link>
          <Link testID="link-h4" variation="h4" onPress={press('h4')}>
            Heading 4 link
          </Link>
          <Link testID="link-h2" variation="h2" onPress={press('h2')}>
            Heading 2 link
          </Link>
        </View>
      )}
    </Demo>

    <Demo id="disabled" title="Disabled" description="dimmed and not pressable">
      {press => (
        <Link testID="link-disabled" disabled onPress={press('disabled')}>
          Disabled link
        </Link>
      )}
    </Demo>
  </GalleryScreen>
);

const styles = StyleSheet.create({
  column: { alignItems: 'flex-start', gap: 12 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
});

export default LinkScreen;
