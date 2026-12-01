import React from 'react';
import { Pressable, StyleProp, Text, TextStyle, View, ViewStyle } from 'react-native';
import { IOS_PRESSED_OPACITY, IOSColors } from '../../libraries';
import { Theme } from '../../libraries/types';
import { getChevronColor, getLabelStyles, getRowStyles, styles } from './TreeView.styles';
import { TreeViewIcon, TreeViewNode, TreeViewSelectionMode } from './TreeView.types';
import { hasChildren } from './TreeView.utils';
import { TreeViewChevron } from './TreeViewChevron';

export interface TreeViewContext {
  testID: string;
  isIOS: boolean;
  colors: Theme;
  iosColors: IOSColors;
  indentation: number;
  selectionMode: TreeViewSelectionMode;
  expandedIds: string[];
  selectedIds: string[];
  onToggle: (node: TreeViewNode) => void;
  onSelect: (node: TreeViewNode) => void;
  itemStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

type ToggleProps = {
  node: TreeViewNode;
  expanded: boolean;
  interactive: boolean;
  ctx: TreeViewContext;
};

const TreeViewToggle = ({ node, expanded, interactive, ctx }: ToggleProps) => {
  if (!hasChildren(node)) {
    return <View style={styles.toggle} />;
  }

  const chevron = (
    <TreeViewChevron
      testID={`${ctx.testID}-chevron-${node.id}`}
      expanded={expanded}
      color={getChevronColor({ isIOS: ctx.isIOS, colors: ctx.colors, iosColors: ctx.iosColors })}
    />
  );

  if (!interactive) {
    return (
      <View style={styles.toggle} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {chevron}
      </View>
    );
  }

  return (
    <Pressable
      testID={`${ctx.testID}-toggle-${node.id}`}
      accessibilityRole="button"
      accessibilityLabel={`${expanded ? 'Collapse' : 'Expand'} ${node.label}`}
      accessibilityState={{ expanded, disabled: !!node.disabled }}
      disabled={node.disabled}
      hitSlop={8}
      onPress={() => ctx.onToggle(node)}
      style={styles.toggle}>
      {chevron}
    </Pressable>
  );
};

const resolveIcon = (icon: TreeViewIcon | undefined, expanded: boolean, selected: boolean) =>
  typeof icon === 'function' ? icon({ expanded, selected }) : icon;

const getItemState = (node: TreeViewNode, ctx: TreeViewContext) => {
  const expandable = hasChildren(node);
  const selectable = ctx.selectionMode !== 'none';

  return {
    expandable,
    selectable,
    expanded: expandable && ctx.expandedIds.includes(node.id),
    selected: selectable && ctx.selectedIds.includes(node.id),
    disabled: !!node.disabled,
  };
};

type ItemState = ReturnType<typeof getItemState>;

const getPressHandler = (node: TreeViewNode, state: ItemState, ctx: TreeViewContext) => {
  if (state.selectable) {
    return () => ctx.onSelect(node);
  }
  return state.expandable ? () => ctx.onToggle(node) : undefined;
};

const TreeViewContent = ({ node, state, ctx }: { node: TreeViewNode; state: ItemState; ctx: TreeViewContext }) => {
  const { expandable, selectable, expanded, selected, disabled } = state;
  const icon = resolveIcon(node.icon, expanded, selected);
  const labelStyles = getLabelStyles({ isIOS: ctx.isIOS, colors: ctx.colors, iosColors: ctx.iosColors, selected });

  return (
    <Pressable
      testID={`${ctx.testID}-item-${node.id}`}
      role="treeitem"
      accessibilityLabel={node.label}
      accessibilityState={{
        disabled,
        expanded: expandable ? expanded : undefined,
        selected: selectable ? selected : undefined,
      }}
      disabled={disabled}
      onPress={getPressHandler(node, state, ctx)}
      style={({ pressed }) => [styles.content, ctx.isIOS && pressed && { opacity: IOS_PRESSED_OPACITY }]}>
      {!!icon && <View style={styles.icon}>{icon}</View>}
      <Text testID={`${ctx.testID}-label-${node.id}`} style={[styles.label, labelStyles, ctx.labelStyle]}>
        {node.label}
      </Text>
    </Pressable>
  );
};

export const TreeViewItem = ({ node, level, ctx }: { node: TreeViewNode; level: number; ctx: TreeViewContext }) => {
  const state = getItemState(node, ctx);
  const { isIOS, colors, iosColors, testID, indentation } = ctx;
  const rowStyles = getRowStyles({
    isIOS,
    colors,
    iosColors,
    level,
    indentation,
    selected: state.selected,
    disabled: state.disabled,
  });

  return (
    <View>
      <View testID={`${testID}-row-${node.id}`} style={[styles.row, rowStyles, ctx.itemStyle]}>
        <TreeViewToggle node={node} expanded={state.expanded} interactive={state.selectable} ctx={ctx} />
        <TreeViewContent node={node} state={state} ctx={ctx} />
      </View>
      {state.expanded && (
        <View testID={`${testID}-group-${node.id}`} role="group">
          {node.children?.map(child => (
            <TreeViewItem key={child.id} node={child} level={level + 1} ctx={ctx} />
          ))}
        </View>
      )}
    </View>
  );
};
