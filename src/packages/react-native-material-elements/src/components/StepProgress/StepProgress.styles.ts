import { StyleSheet } from 'react-native';

export const MARKER_SIZE = { material: 24, ios: 28 };
export const CONNECTOR_THICKNESS = { material: 2, ios: 1 };
export const CONNECTOR_GAP = 6;
export const VERTICAL_MIN_CONNECTOR = 24;

export const styles = StyleSheet.create({
  horizontalContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  horizontalStep: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  horizontalConnector: {
    position: 'absolute',
    left: '50%',
    right: '-50%',
  },
  verticalStep: {
    flexDirection: 'row',
  },
  verticalRail: {
    alignItems: 'center',
  },
  verticalConnector: {
    flex: 1,
    minHeight: VERTICAL_MIN_CONNECTOR,
    marginVertical: 4,
  },
  verticalContent: {
    flex: 1,
    marginLeft: 12,
  },
  verticalContentSpaced: {
    paddingBottom: 12,
  },
  marker: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerText: {
    color: '#FFFFFF',
    fontWeight: '600',
    textAlign: 'center',
  },
  check: {
    borderColor: '#FFFFFF',
    borderRightWidth: 2,
    borderBottomWidth: 2,
    transform: [{ rotate: '45deg' }],
  },
  horizontalLabel: {
    marginTop: 8,
    textAlign: 'center',
  },
  horizontalDescription: {
    marginTop: 2,
    textAlign: 'center',
  },
});
