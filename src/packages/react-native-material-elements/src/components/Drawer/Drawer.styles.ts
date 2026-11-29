import { StyleSheet, ViewStyle } from 'react-native';
import { IOSColors } from '../../libraries/themes/design';
import { Theme } from '../../libraries/themes/theme';
import { DrawerAnchor } from './Drawer.types';

export const DRAWER_SCRIM = 'rgba(0,0,0,0.32)';

export const styles = StyleSheet.create({
  root: { flex: 1 },
  rootLeft: { flexDirection: 'row', justifyContent: 'flex-start' },
  rootRight: { flexDirection: 'row', justifyContent: 'flex-end' },
  temporaryWrapper: { height: '100%' },
  persistentWrapper: { height: '100%', overflow: 'hidden' },
  panel: { flex: 1, overflow: 'hidden' },
  persistentPanel: { height: '100%' },
  content: { flex: 1 },
});

export const materialPanelStyle = (colors: Theme, anchor: DrawerAnchor, elevated: boolean): ViewStyle => {
  const isLeft = anchor === 'left';
  return {
    backgroundColor: colors.gray[50],
    borderTopEndRadius: isLeft ? 16 : 0,
    borderBottomEndRadius: isLeft ? 16 : 0,
    borderTopStartRadius: isLeft ? 0 : 16,
    borderBottomStartRadius: isLeft ? 0 : 16,
    ...(elevated && { elevation: 1 }),
  };
};

export const iosPanelStyle = (colors: IOSColors, anchor: DrawerAnchor): ViewStyle => ({
  backgroundColor: colors.groupedBackground,
  borderColor: colors.separator,
  ...(anchor === 'left' ? { borderEndWidth: StyleSheet.hairlineWidth } : { borderStartWidth: StyleSheet.hairlineWidth }),
});
