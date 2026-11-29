import { StyleSheet } from 'react-native';

export const RATING_SIZE = { material: 32, ios: 28 };
export const GLYPH = '★';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    alignItems: 'center',
  },
  item: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  fill: {
    position: 'absolute',
    top: 0,
    start: 0,
    overflow: 'hidden',
  },
  glyph: {
    textAlign: 'center',
    includeFontPadding: false,
  },
});
