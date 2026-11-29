import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Avatar, Card, CardAction, CardContent, CardHeader, CardMedia } from '../../src/packages/react-native-material-elements';
import { DemoBody, DemoHeading, DemoLabel } from '../components/DemoLabel';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';
import { useGalleryColors } from '../GalleryContext';
import { sampleImages } from '../sampleImages';

const LONG_TEXT =
  'This impressive paella is a perfect party dish and a fun meal to cook together with your guests. Add 1 cup of frozen peas ' +
  'along with the mussels, if you like. Heat 2 tablespoons of olive oil in a paella pan or a large, deep skillet over medium-high ' +
  'heat, then add the chicken, shrimp and chorizo and cook, stirring occasionally, until lightly browned, 6 to 8 minutes.';

const CardScreen = () => {
  const colors = useGalleryColors();
  const [lastAction, setLastAction] = React.useState('none');
  const [actions, setActions] = React.useState(0);
  const [liked, setLiked] = React.useState(false);
  const surface = { backgroundColor: colors.surface };

  const act = (name: string) => () => {
    setLastAction(name);
    setActions(count => count + 1);
  };

  return (
    <GalleryScreen id="card" title="Card">
      <Section
        title="Default"
        description="Without a variation the material card has no visual style, the iOS card is a rounded surface">
        <Card testID="card-default">
          <CardHeader>
            <DemoHeading>Shrimp and Chorizo Paella</DemoHeading>
          </CardHeader>
          <CardContent>
            <DemoBody>Header and content only.</DemoBody>
          </CardContent>
        </Card>
      </Section>

      <Section title="Outlined">
        <Card testID="card-outlined" variation="outlined">
          <CardContent>
            <DemoBody>An outlined card with a border (material) or a hairline separator border (iOS).</DemoBody>
          </CardContent>
        </Card>
      </Section>

      <Section title="Custom surface" description="sx / style are applied on top of the design defaults">
        <Card testID="card-custom" style={[styles.elevated, surface]}>
          <CardContent>
            <DemoBody>Card with a custom radius and shadow.</DemoBody>
          </CardContent>
        </Card>
      </Section>

      <Section title="Media card" description="Header with an avatar, media, content and actions">
        <Card testID="card-media-card" style={[styles.clipped, surface]}>
          <CardHeader sx={{ fDirection: 'row', items: 'center', gap: 10 }}>
            <Avatar testID="card-avatar" source={sampleImages.ocean} size={40} variation="rounded" />
            <View>
              <DemoHeading>Shrimp and Chorizo Paella</DemoHeading>
              <DemoLabel>September 14, 2016</DemoLabel>
            </View>
          </CardHeader>
          <CardMedia testID="card-media" source={sampleImages.sunset} sx={{ w: '100%' }} height={140} resizeMode="cover" />
          <CardContent>
            <DemoBody>Add 1 cup of frozen peas along with the mussels, if you like.</DemoBody>
          </CardContent>
          <View style={styles.actions}>
            <CardAction testID="card-action-share" onPress={act('share')}>
              <DemoBody>Share</DemoBody>
            </CardAction>
            <CardAction testID="card-action-like" onPress={() => setLiked(value => !value)}>
              <DemoBody>{liked ? 'Liked' : 'Like'}</DemoBody>
            </CardAction>
            <CardAction testID="card-action-disabled" disabled onPress={act('disabled')}>
              <DemoBody>Disabled</DemoBody>
            </CardAction>
          </View>
        </Card>
      </Section>

      <Section title="Long content">
        <Card testID="card-long" variation="outlined" style={surface}>
          <CardHeader>
            <DemoHeading>Recipe</DemoHeading>
          </CardHeader>
          <CardContent>
            <DemoBody testID="card-long-text">{LONG_TEXT}</DemoBody>
          </CardContent>
          <CardAction testID="card-action-more" onPress={act('more')}>
            <DemoBody>Read more</DemoBody>
          </CardAction>
        </Card>
      </Section>

      <Section title="Result">
        <Readout label="Last action" value={lastAction} testID="card-last-action" />
        <Readout label="Actions pressed" value={actions} testID="card-action-count" />
        <Readout label="Is liked" value={liked} testID="card-liked" />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  elevated: {
    borderRadius: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  clipped: { overflow: 'hidden', borderRadius: 10 },
  actions: { flexDirection: 'row' },
});

export default CardScreen;
