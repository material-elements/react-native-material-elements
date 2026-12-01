import React from 'react';
import { StyleProp, TextStyle, ViewProps, ViewStyle } from 'react-native';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';

export type TreeViewSelectionMode = 'none' | 'single' | 'multiple';

export interface TreeViewIconState {
  expanded: boolean;
  selected: boolean;
}

export type TreeViewIcon = React.ReactNode | ((state: TreeViewIconState) => React.ReactNode);

export interface TreeViewNode {
  /**
   * Unique id of the node. Used by `expandedIds` and `selectedIds`.
   */
  id: string;
  /**
   * Text of the node.
   */
  label: string;
  /**
   * Icon shown before the label. Accepts an element or `({ expanded, selected }) => element`.
   */
  icon?: TreeViewIcon;
  /**
   * Child nodes. A node with at least one child can be expanded.
   */
  children?: TreeViewNode[];
  /**
   * Blocks the interaction with the node and reduces its opacity.
   */
  disabled?: boolean;
}

export interface TreeViewProps extends ViewProps {
  /**
   * Root nodes of the tree.
   */
  nodes: TreeViewNode[];
  /**
   * Ids of the expanded nodes (controlled). Pair it with `onToggle`.
   */
  expandedIds?: string[];
  /**
   * Ids of the nodes that are expanded initially (uncontrolled).
   */
  defaultExpandedIds?: string[];
  /**
   * Called when a node is expanded or collapsed, with the next list of expanded ids.
   */
  onToggle?: (node: TreeViewNode, expanded: boolean, expandedIds: string[]) => void;
  /**
   * Selection behavior. With `none` pressing a node toggles it, otherwise pressing selects it and only the chevron toggles.
   */
  selectionMode?: TreeViewSelectionMode;
  /**
   * Ids of the selected nodes (controlled). Pair it with `onSelectionChange`.
   */
  selectedIds?: string[];
  /**
   * Ids of the nodes that are selected initially (uncontrolled).
   */
  defaultSelectedIds?: string[];
  /**
   * Called when the selection changes, with the next list of selected ids.
   */
  onSelectionChange?: (selectedIds: string[], node: TreeViewNode) => void;
  /**
   * Horizontal offset added for every nesting level.
   */
  indentation?: number;
  /**
   * Styles of the container.
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Additional styles of the container using the base styles.
   */
  sx?: BaseStyles;
  /**
   * Styles of every row.
   */
  itemStyle?: StyleProp<ViewStyle>;
  /**
   * Styles of every label.
   */
  labelStyle?: StyleProp<TextStyle>;
  /**
   * Visual language of the tree. Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
