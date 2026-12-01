import { useCallback, useState } from 'react';
import { TreeViewNode, TreeViewSelectionMode } from './TreeView.types';

export const hasChildren = (node: TreeViewNode) => !!node.children && node.children.length > 0;

export const toggleId = (ids: string[], id: string) => (ids.includes(id) ? ids.filter(current => current !== id) : [...ids, id]);

/** Returns the next selected ids, or `null` when pressing the node does not change the selection. */
export const getNextSelection = (selectedIds: string[], id: string, mode: TreeViewSelectionMode): string[] | null => {
  if (mode === 'multiple') {
    return toggleId(selectedIds, id);
  }
  return selectedIds.length === 1 && selectedIds[0] === id ? null : [id];
};

/** Keeps the ids in state until the `value` prop takes over (controlled). */
export const useControllableIds = (value: string[] | undefined, defaultValue: string[] | undefined) => {
  const [internal, setInternal] = useState<string[]>(defaultValue ?? []);
  const ids = value ?? internal;
  const setIds = useCallback((next: string[]) => setInternal(next), []);

  return [ids, setIds] as const;
};
