import React from 'react';
import { View } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { DEFAULT_INDENTATION } from './TreeView.styles';
import { TreeViewNode, TreeViewProps } from './TreeView.types';
import { getNextSelection, toggleId, useControllableIds } from './TreeView.utils';
import { TreeViewItem } from './TreeViewItem';

export const TreeView = React.forwardRef<View, TreeViewProps>(
  (
    {
      nodes,
      expandedIds,
      defaultExpandedIds,
      onToggle,
      selectionMode = 'none',
      selectedIds,
      defaultSelectedIds,
      onSelectionChange,
      indentation = DEFAULT_INDENTATION,
      style,
      sx,
      itemStyle,
      labelStyle,
      design,
      testID = 'tree-view',
      ...props
    },
    ref,
  ) => {
    const colors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const isIOS = useDesign(design) === 'ios';
    const [expanded, setExpanded] = useControllableIds(expandedIds, defaultExpandedIds);
    const [selected, setSelected] = useControllableIds(selectedIds, defaultSelectedIds);

    const handleToggle = (node: TreeViewNode) => {
      const next = toggleId(expanded, node.id);
      setExpanded(next);
      onToggle?.(node, next.includes(node.id), next);
    };

    const handleSelect = (node: TreeViewNode) => {
      const next = getNextSelection(selected, node.id, selectionMode);
      if (next) {
        setSelected(next);
        onSelectionChange?.(next, node);
      }
    };

    const ctx = {
      testID,
      isIOS,
      colors,
      iosColors,
      indentation,
      selectionMode,
      expandedIds: expanded,
      selectedIds: selected,
      onToggle: handleToggle,
      onSelect: handleSelect,
      itemStyle,
      labelStyle,
    };

    return (
      <View role="tree" {...props} ref={ref} testID={testID} style={[style, sx && generateElementStyles(sx)]}>
        {nodes.map(node => (
          <TreeViewItem key={node.id} node={node} level={0} ctx={ctx} />
        ))}
      </View>
    );
  },
);

TreeView.displayName = 'TreeView';
