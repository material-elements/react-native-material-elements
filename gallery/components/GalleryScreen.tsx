import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useGalleryColors } from '../GalleryContext';

export const GALLERY_SCROLL_ID = 'gallery-scroll';

interface GalleryScreenProps {
  /** Component id from the registry, the root gets the testID `<id>-screen` */
  id: string;
  title: string;
  children: React.ReactNode;
}

/**
 * Root of every component screen. Provides the scroll container (testID `gallery-scroll`) used by the e2e tests
 * and a readable background for every design / theme version / mode combination.
 */
export const GalleryScreen = ({ id, title, children }: GalleryScreenProps) => {
  const colors = useGalleryColors();

  return (
    <ScrollView
      testID={GALLERY_SCROLL_ID}
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled">
      <View testID={`${id}-screen`} collapsable={false}>
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        {children}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 200 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12 },
});
