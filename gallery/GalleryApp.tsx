import React from 'react';
import { BackHandler, FlatList, Pressable, SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { AppAlertHost, Design, ThemeProvider, ThemeVersion, Toast } from '../src/packages/react-native-material-elements';
import { GalleryMode, GalleryProvider, GalleryState, useGallery, useGalleryColors } from './GalleryContext';
import { registry } from './registry';
import { GalleryEntry } from './types';

const DESIGNS: Design[] = ['material', 'ios'];
const VERSIONS: ThemeVersion[] = ['v1', 'v2', 'v3', 'v4', 'v5'];
const MODES: GalleryMode[] = ['light', 'dark'];

const Chip = ({
  label,
  selected,
  onPress,
  testID,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
  testID: string;
}) => {
  const colors = useGalleryColors();
  const backgroundColor = selected ? colors.chipSelected : colors.chip;
  const color = selected ? colors.chipSelectedText : colors.chipText;

  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.chip, { backgroundColor }]}>
      <Text style={[styles.chipText, { color }]}>{label}</Text>
    </Pressable>
  );
};

const Controls = () => {
  const { design, themeVersion, mode, setDesign, setThemeVersion, setMode } = useGallery();

  return (
    <View testID="gallery-controls" style={styles.controls}>
      <View style={styles.controlRow}>
        {DESIGNS.map(value => (
          <Chip
            key={value}
            testID={`gallery-design-${value}`}
            label={value}
            selected={design === value}
            onPress={() => setDesign(value)}
          />
        ))}
        {MODES.map(value => (
          <Chip
            key={value}
            testID={`gallery-mode-${value}`}
            label={value}
            selected={mode === value}
            onPress={() => setMode(value)}
          />
        ))}
      </View>
      <View style={styles.controlRow}>
        {VERSIONS.map(value => (
          <Chip
            key={value}
            testID={`gallery-theme-${value}`}
            label={value}
            selected={themeVersion === value}
            onPress={() => setThemeVersion(value)}
          />
        ))}
      </View>
    </View>
  );
};

const List = ({ onOpen }: { onOpen: (entry: GalleryEntry) => void }) => {
  const colors = useGalleryColors();

  return (
    <FlatList
      testID="gallery-list"
      data={registry}
      keyExtractor={item => item.id}
      contentContainerStyle={styles.listContent}
      renderItem={({ item }) => (
        <Pressable
          testID={`gallery-item-${item.id}`}
          accessibilityRole="button"
          onPress={() => onOpen(item)}
          style={[styles.item, { backgroundColor: colors.surface }]}>
          <Text style={[styles.itemTitle, { color: colors.text }]}>{item.title}</Text>
          <Text style={styles.itemGroup}>{item.group}</Text>
        </Pressable>
      )}
    />
  );
};

const Gallery = () => {
  const { mode, design, themeVersion } = useGallery();
  const colors = useGalleryColors();
  const [selected, setSelected] = React.useState<GalleryEntry | null>(null);

  React.useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (selected) {
        setSelected(null);
        return true;
      }
      return false;
    });
    return () => subscription.remove();
  }, [selected]);

  return (
    <ThemeProvider mode={mode} design={design} themeVersion={themeVersion}>
      <StatusBar barStyle={mode === 'dark' ? 'light-content' : 'dark-content'} />
      <SafeAreaView style={[styles.root, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          {selected ? (
            <Pressable testID="gallery-back" accessibilityRole="button" onPress={() => setSelected(null)} hitSlop={12}>
              <Text style={styles.back}>‹ Components</Text>
            </Pressable>
          ) : (
            <Text testID="gallery-title" style={[styles.headerTitle, { color: colors.text }]}>
              Components
            </Text>
          )}
        </View>
        <Controls />
        <View style={styles.flex}>{selected ? <selected.Screen /> : <List onOpen={setSelected} />}</View>
        <Toast />
        <AppAlertHost />
      </SafeAreaView>
    </ThemeProvider>
  );
};

export interface GalleryAppProps {
  initialState?: Partial<GalleryState>;
}

/** Showcase app: every component of the library on its own screen, with controls for design, theme version and mode. */
export const GalleryApp = ({ initialState }: GalleryAppProps) => (
  <GalleryProvider initialState={initialState}>
    <Gallery />
  </GalleryProvider>
);

const styles = StyleSheet.create({
  flex: { flex: 1 },
  root: { flex: 1 },
  header: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 4, minHeight: 40, justifyContent: 'center' },
  headerTitle: { fontSize: 28, fontWeight: '700' },
  back: { color: '#007AFF', fontSize: 17 },
  controls: { paddingHorizontal: 16, paddingBottom: 8, gap: 6 },
  controlRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  chipText: { fontSize: 12, fontWeight: '600' },
  listContent: { paddingHorizontal: 16, paddingBottom: 40, gap: 8 },
  item: { padding: 14, borderRadius: 10, flexDirection: 'row', justifyContent: 'space-between' },
  itemTitle: { fontSize: 16 },
  itemGroup: { fontSize: 13, color: '#8E8E93' },
});
