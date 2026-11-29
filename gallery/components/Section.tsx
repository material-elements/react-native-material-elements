import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useGalleryColors } from '../GalleryContext';

interface SectionProps {
  title: string;
  /** Optional description shown under the title */
  description?: string;
  children: React.ReactNode;
}

/** A titled group of demos inside a component screen. */
export const Section = ({ title, description, children }: SectionProps) => {
  const colors = useGalleryColors();

  return (
    <View style={styles.section}>
      <Text style={[styles.title, { color: colors.sectionTitle }]}>{title.toUpperCase()}</Text>
      {description ? <Text style={[styles.description, { color: colors.secondaryText }]}>{description}</Text> : null}
      <View style={styles.body}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: { marginBottom: 24 },
  title: { fontSize: 12, fontWeight: '600', letterSpacing: 0.4, marginBottom: 4 },
  description: { fontSize: 12, marginBottom: 8 },
  body: { gap: 12 },
});
