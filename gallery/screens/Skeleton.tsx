import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Skeleton } from '../../src/packages/react-native-material-elements';
import { DemoLabel } from '../components/DemoLabel';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

/** Shows the placeholder while loading and the real content once it is hidden. */
const Placeholder = ({
  loading,
  skeleton,
  content,
}: {
  loading: boolean;
  skeleton: React.ReactNode;
  content: React.ReactNode;
}) => <>{loading ? skeleton : content}</>;

const SkeletonScreen = () => {
  const [loading, setLoading] = React.useState(false);

  return (
    <GalleryScreen id="skeleton" title="Skeleton">
      <Section
        title="Loading state"
        description="The skeletons pulse forever, which keeps the app busy for Detox, so they start hidden (content shown).">
        <Button
          testID="skeleton-toggle"
          variation={loading ? 'outlined' : 'contained'}
          label={loading ? 'Show content' : 'Show skeletons'}
          onPress={() => setLoading(value => !value)}
        />
        <Readout label="State" value={loading ? 'loading' : 'loaded'} testID="skeleton-state" />
      </Section>

      <Section title="Text lines">
        <View testID="skeleton-demo-text" style={styles.demo}>
          <Placeholder
            loading={loading}
            skeleton={
              <>
                <Skeleton testID="skeleton-text-title" sx={{ w: '60%', h: 16, r: 4, mb: 8 }} />
                <Skeleton testID="skeleton-text-line-1" sx={{ w: '100%', h: 12, r: 4, mb: 8 }} />
                <Skeleton testID="skeleton-text-line-2" sx={{ w: '80%', h: 12, r: 4 }} />
              </>
            }
            content={
              <>
                <DemoLabel testID="skeleton-text-loaded">Title of the article</DemoLabel>
                <DemoLabel>The first line of the loaded content.</DemoLabel>
                <DemoLabel>The second line of the loaded content.</DemoLabel>
              </>
            }
          />
        </View>
      </Section>

      <Section title="Avatar and text">
        <View testID="skeleton-demo-avatar" style={styles.row}>
          <Placeholder
            loading={loading}
            skeleton={
              <>
                <Skeleton testID="skeleton-avatar-circle" sx={{ w: 48, h: 48, r: 24 }} />
                <View style={styles.flex}>
                  <Skeleton sx={{ w: 160, h: 16, r: 4, mb: 8 }} />
                  <Skeleton sx={{ w: 100, h: 12, r: 4 }} />
                </View>
              </>
            }
            content={<DemoLabel testID="skeleton-avatar-loaded">Alex Morgan, online</DemoLabel>}
          />
        </View>
      </Section>

      <Section title="Card placeholder">
        <View testID="skeleton-demo-card" style={styles.demo}>
          <Placeholder
            loading={loading}
            skeleton={
              <>
                <Skeleton testID="skeleton-card-media" sx={{ w: '100%', h: 120, r: 8, mb: 12 }} />
                <Skeleton sx={{ w: '70%', h: 16, r: 4, mb: 8 }} />
                <Skeleton sx={{ w: '40%', h: 12, r: 4 }} />
              </>
            }
            content={<DemoLabel testID="skeleton-card-loaded">Card content</DemoLabel>}
          />
        </View>
      </Section>

      <Section title="Shapes">
        <View testID="skeleton-demo-shapes" style={styles.row}>
          <Placeholder
            loading={loading}
            skeleton={
              <>
                <Skeleton testID="skeleton-shape-circle" sx={{ w: 56, h: 56, r: 28 }} />
                <Skeleton testID="skeleton-shape-square" sx={{ w: 56, h: 56, r: 0 }} />
                <Skeleton testID="skeleton-shape-rounded" sx={{ w: 56, h: 56, r: 12 }} />
                <Skeleton testID="skeleton-shape-pill" sx={{ w: 96, h: 28, r: 14 }} />
              </>
            }
            content={<DemoLabel testID="skeleton-shapes-loaded">Shapes loaded</DemoLabel>}
          />
        </View>
      </Section>

      <Section title="Colors and speed" description="Default color, custom color, 500 ms and 2000 ms pulse">
        <View testID="skeleton-demo-custom" style={styles.demo}>
          <Placeholder
            loading={loading}
            skeleton={
              <>
                <Skeleton testID="skeleton-custom-default" sx={{ w: '100%', h: 20, r: 4 }} />
                <Skeleton testID="skeleton-custom-color" backgroundColor="#90CAF9" sx={{ w: '100%', h: 20, r: 4 }} />
                <Skeleton testID="skeleton-custom-fast" animationDuration={500} sx={{ w: '100%', h: 20, r: 4 }} />
                <Skeleton testID="skeleton-custom-slow" animationDuration={2000} sx={{ w: '100%', h: 20, r: 4 }} />
              </>
            }
            content={<DemoLabel testID="skeleton-custom-loaded">Custom loaded</DemoLabel>}
          />
        </View>
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  demo: { gap: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  flex: { flex: 1 },
});

export default SkeletonScreen;
