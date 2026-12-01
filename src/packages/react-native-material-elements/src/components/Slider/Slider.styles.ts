import { StyleSheet } from 'react-native';

export const SLIDER_METRICS = {
  material: { thumb: 20, track: 6, height: 40 },
  ios: { thumb: 28, track: 4, height: 44 },
};

export const RANGE_THUMB_LABELS = ['Minimum value', 'Maximum value'];
export const LABEL_WIDTH = 64;
export const MARK_SIZE = 4;

export const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignSelf: 'stretch',
  },
  layer: {
    ...StyleSheet.absoluteFillObject,
  },
  track: {
    position: 'absolute',
    start: 0,
    end: 0,
  },
  fill: {
    position: 'absolute',
  },
  mark: {
    position: 'absolute',
    width: MARK_SIZE,
    height: MARK_SIZE,
    borderRadius: MARK_SIZE / 2,
  },
  thumb: {
    position: 'absolute',
  },
  labelWrapper: {
    position: 'absolute',
    width: LABEL_WIDTH,
    alignItems: 'center',
  },
  bubbleText: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  bubble: {
    minWidth: 28,
    height: 28,
    paddingHorizontal: 8,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
