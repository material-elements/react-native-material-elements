import React from 'react';
import { BreadcrumbItem } from './Breadcrumbs.types';

export type BreadcrumbEntry = { type: 'item'; item: BreadcrumbItem; index: number } | { type: 'collapse' };

/**
 * Builds the list of entries to render. When there are more than `maxItems` items the middle ones are replaced by a single
 * `collapse` entry, keeping `itemsBeforeCollapse` items at the start and `itemsAfterCollapse` at the end.
 */
export const getBreadcrumbEntries = (
  items: BreadcrumbItem[],
  {
    maxItems,
    itemsBeforeCollapse,
    itemsAfterCollapse,
    expanded,
  }: Record<'maxItems' | 'itemsBeforeCollapse' | 'itemsAfterCollapse', number> & { expanded: boolean },
): BreadcrumbEntry[] => {
  const all: BreadcrumbEntry[] = items.map((item, index) => ({ type: 'item', item, index }));
  const before = Math.max(0, itemsBeforeCollapse);
  const after = Math.max(1, itemsAfterCollapse);

  if (expanded || items.length <= maxItems || before + after >= items.length) {
    return all;
  }

  return [...all.slice(0, before), { type: 'collapse' }, ...all.slice(items.length - after)];
};

export const getDefaultSeparator = (isIOS: boolean, isRTL: boolean) => {
  if (!isIOS) {
    return '/';
  }
  return isRTL ? '‹' : '›';
};

export const assignRef = <T>(ref: React.ForwardedRef<T>, node: T | null) => {
  if (typeof ref === 'function') {
    ref(node);
  } else if (ref) {
    ref.current = node;
  }
};
