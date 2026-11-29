import { StyleSheet } from 'react-native';
import { RADIO_ITEM_CONTAINER_DEFAULT_SIZE, RADIO_PADDING_SPACE_SMALL } from './constants';

export const styles = StyleSheet.create({
  radioRootContainer: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
  },
  baseButtonContainer: {
    width: 'auto',
  },
  contentContainer: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    paddingTop: 4,
    paddingBottom: 4,
    paddingStart: 6,
    paddingEnd: 6,
  },
  baseButton: {
    padding: 8,
  },
  radioOutline: {
    borderRadius: 100,
    borderWidth: 0.8,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: RADIO_PADDING_SPACE_SMALL,
  },
  radioCircle: {
    borderRadius: 100,
  },
  iosRoot: {
    flexDirection: 'column',
  },
  iosRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 44,
    paddingVertical: 11,
    paddingHorizontal: 16,
  },
  iosContent: {
    flex: 1,
    justifyContent: 'center',
  },
  iosCheckContainer: {
    width: 24,
    height: 24,
    marginStart: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iosCheckMark: {
    width: 9,
    height: 16,
    marginTop: -3,
    borderRightWidth: 2.5,
    borderBottomWidth: 2.5,
    transform: [{ rotate: '45deg' }],
  },
  iosSeparator: {
    height: StyleSheet.hairlineWidth,
    marginStart: 16,
  },
  radioItemContainer: {
    minWidth: RADIO_ITEM_CONTAINER_DEFAULT_SIZE,
    minHeight: RADIO_ITEM_CONTAINER_DEFAULT_SIZE,
  },
});
