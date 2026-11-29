import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useGalleryColors } from '../GalleryContext';

/** Small caption above / next to a demo, in the neutral gallery colors (readable in light and dark mode). */
export const DemoLabel = ({ children, testID }: { children: React.ReactNode; testID?: string }) => {
  const colors = useGalleryColors();

  return (
    <Text testID={testID} style={[styles.label, { color: colors.secondaryText }]}>
      {children}
    </Text>
  );
};

/** A caption followed by a demo, stacked. */
export const DemoRow = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <View style={styles.row}>
    <DemoLabel>{label}</DemoLabel>
    {children}
  </View>
);

/** Title text for content placed inside the demoed component, in the primary gallery text color. */
export const DemoHeading = ({ children, testID }: { children: React.ReactNode; testID?: string }) => {
  const colors = useGalleryColors();

  return (
    <Text testID={testID} style={[styles.heading, { color: colors.text }]}>
      {children}
    </Text>
  );
};

/** Body text for content placed inside the demoed component, in the primary gallery text color. */
export const DemoBody = ({ children, testID }: { children: React.ReactNode; testID?: string }) => {
  const colors = useGalleryColors();

  return (
    <Text testID={testID} style={[styles.body, { color: colors.text }]}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  label: { fontSize: 12 },
  row: { gap: 4 },
  heading: { fontSize: 17, fontWeight: '600' },
  body: { fontSize: 14 },
});
