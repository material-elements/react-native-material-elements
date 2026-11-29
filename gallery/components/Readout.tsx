import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useGalleryColors } from '../GalleryContext';

interface ReadoutProps {
  /** Human readable name of the value, e.g. `Pressed` */
  label: string;
  /** Current value, shown live on the device. Rendered with `String(value)` */
  value: string | number | boolean | null | undefined;
  /** testID of the value text, e2e tests assert on it with `toHaveText` */
  testID: string;
}

/**
 * A live read-out of a component value (pressed count, selected index, slider value ...).
 * The label is `<testID>-label` and the value text carries the `testID`, so tests can assert the exact value.
 */
export const Readout = ({ label, value, testID }: ReadoutProps) => {
  const colors = useGalleryColors();

  return (
    <View style={styles.row}>
      <Text testID={`${testID}-label`} style={[styles.label, { color: colors.text }]}>
        {label}
      </Text>
      <Text testID={testID} style={[styles.value, { color: colors.text }]}>
        {String(value)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  label: { fontSize: 13, opacity: 0.6 },
  value: { fontSize: 13, fontWeight: '600', fontVariant: ['tabular-nums'] },
});
