# TreeView

The `TreeView` component shows hierarchical data such as a file system, a category tree or a settings outline. Nodes with children expand and collapse with an animated chevron, and the tree can optionally select one or several nodes.

## Import

```tsx
import { TreeView } from 'react-native-material-elements';
import type { TreeViewNode } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { TreeView, TreeViewNode } from 'react-native-material-elements';

const nodes: TreeViewNode[] = [
  {
    id: 'documents',
    label: 'Documents',
    children: [
      { id: 'resume', label: 'Resume.pdf' },
      { id: 'invoices', label: 'Invoices', children: [{ id: 'march', label: 'March.pdf' }] },
    ],
  },
  { id: 'notes', label: 'Notes.txt' },
];

export const Example = () => <TreeView nodes={nodes} defaultExpandedIds={['documents']} />;
```

### Node

| Property    | Type                                                 | Description                                                                                       |
| ----------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `id`        | `string`                                             | Unique id of the node. Used by `expandedIds` and `selectedIds`.                                   |
| `label`     | `string`                                             | Text of the node. Also the accessibility label.                                                   |
| `icon?`     | `ReactNode \| ({ expanded, selected }) => ReactNode` | Icon shown before the label.                                                                      |
| `children?` | `TreeViewNode[]`                                     | Child nodes. A node with at least one child can be expanded.                                      |
| `disabled?` | `boolean`                                            | Blocks the interaction with the node, reduces its opacity and sets `accessibilityState.disabled`. |

## Props

`TreeView` accepts every prop of React Native's `View`. The `ref` points to the container view.

| Property              | Type                                    | Default       | Description                                                                                                                            |
| --------------------- | --------------------------------------- | ------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `nodes`               | `TreeViewNode[]`                        | -             | Root nodes of the tree.                                                                                                                |
| `expandedIds?`        | `string[]`                              | -             | Ids of the expanded nodes (controlled). Pair it with `onToggle`.                                                                       |
| `defaultExpandedIds?` | `string[]`                              | `[]`          | Ids of the nodes that are expanded initially (uncontrolled).                                                                           |
| `onToggle?`           | `(node, expanded, expandedIds) => void` | -             | Called when a node is expanded or collapsed, with the new state of the node and the next list of expanded ids.                         |
| `selectionMode?`      | `'none' \| 'single' \| 'multiple'`      | `'none'`      | With `none` pressing a node toggles it. Otherwise pressing a node selects it and only the chevron toggles it.                          |
| `selectedIds?`        | `string[]`                              | -             | Ids of the selected nodes (controlled). Pair it with `onSelectionChange`.                                                              |
| `defaultSelectedIds?` | `string[]`                              | `[]`          | Ids of the nodes that are selected initially (uncontrolled).                                                                           |
| `onSelectionChange?`  | `(selectedIds, node) => void`           | -             | Called when the selection changes, with the next list of selected ids and the pressed node.                                            |
| `indentation?`        | `number`                                | `20`          | Horizontal offset added for every nesting level. Applied as start padding, so it mirrors in right-to-left languages.                   |
| `style?`              | `StyleProp<ViewStyle>`                  | -             | Styles of the container.                                                                                                               |
| `sx?`                 | [Styles](/utils/base-styles)            | -             | Additional styles of the container using the base styles.                                                                              |
| `itemStyle?`          | `StyleProp<ViewStyle>`                  | -             | Styles of every row.                                                                                                                   |
| `labelStyle?`         | `StyleProp<TextStyle>`                  | -             | Styles of every label.                                                                                                                 |
| `testID?`             | `string`                                | `'tree-view'` | `testID` of the container. Parts use `<testID>-row-<id>`, `-item-<id>`, `-label-<id>`, `-toggle-<id>`, `-chevron-<id>`, `-group-<id>`. |
| `design?`             | `'material' \| 'ios'`                   | `'material'`  | Visual language of the tree. Takes precedence over the `ThemeProvider` `design`.                                                       |

## Design: Material vs iOS

| Aspect   | Material                                                 | iOS                                             |
| -------- | -------------------------------------------------------- | ----------------------------------------------- |
| Label    | Theme gray `900`, `16` px.                               | System label color, `17` pt.                    |
| Selected | Primary `100` row background with a primary `800` label. | Tertiary fill row background with a blue label. |
| Chevron  | Theme gray `600`.                                        | System tertiary label color.                    |
| Pressed  | Default press feedback.                                  | Pressed rows fade to `0.3` opacity.             |
| Disabled | `0.38` opacity.                                          | `0.4` opacity.                                  |

Colors follow the theme version and light / dark mode in both designs.

## Examples

### Controlled expansion

```tsx
const [expandedIds, setExpandedIds] = React.useState<string[]>([]);

<TreeView nodes={nodes} expandedIds={expandedIds} onToggle={(_node, _expanded, ids) => setExpandedIds(ids)} />;
```

### Single selection

```tsx
const [selected, setSelected] = React.useState<string[]>([]);

<TreeView nodes={nodes} selectionMode="single" selectedIds={selected} onSelectionChange={ids => setSelected(ids)} />;
```

In `single` mode pressing the selected node again keeps it selected and does not call `onSelectionChange`. Use `selectionMode="multiple"` to select and deselect several nodes.

### Icons that follow the state

```tsx
const nodes: TreeViewNode[] = [
  {
    id: 'documents',
    label: 'Documents',
    icon: ({ expanded }) => <Icon name={expanded ? 'folder-open' : 'folder'} />,
    children: [{ id: 'resume', label: 'Resume.pdf' }],
  },
];
```

## Notes

- The container has `role="tree"`, every row has `role="treeitem"` with `accessibilityState.expanded` (only for nodes with children), `selected` (only when the selection is on) and `disabled`. React Native has no `accessibilityRole` for trees, so the `role` prop is used. Consumer props are spread last, so they win.
- With a selection mode the chevron is a separate button labelled `Expand <label>` / `Collapse <label>` with a larger hit area. Without a selection the chevron is decorative and the row itself toggles.
- Collapsed nodes do not render their children.
- The chevron rotation is native driven and skipped when the user enabled "Reduce Motion". The collapsed chevron points to the end of the row, so it flips in right-to-left languages.
- Disabled nodes cannot be toggled or selected, their children can still be reached when the node is listed in `expandedIds` or `defaultExpandedIds`.
