import { StyleSheet } from 'react-native';
import { getIOSShadow, iosRadius } from '../../libraries';

export const styles = StyleSheet.create({
  listContainer: {
    width: '100%',
    borderRadius: 5,
    overflow: 'hidden',
    maxHeight: 300,
    marginTop: 5,
  },
  iosListContainer: {
    borderRadius: iosRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'visible',
    ...getIOSShadow('lg'),
  },
  iosListScrollView: {
    borderRadius: iosRadius.lg,
    overflow: 'hidden',
  },
  iosCheckmark: {
    fontSize: 17,
    fontWeight: '600',
  },
  listContainerScrollView: {
    paddingVertical: 2,
    flexGrow: 1,
  },
  dropDownModal: {
    backgroundColor: 'transparent',
    flex: 1,
    paddingHorizontal: 10,
  },
  dropDownInputWrapper: { borderWidth: 0.7, height: 30 },
  searchInputStyle: {
    borderWidth: 0,
  },
});
