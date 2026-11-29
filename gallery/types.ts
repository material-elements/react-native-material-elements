import { ComponentType } from 'react';

export interface GalleryEntry {
  /** kebab-case id, used for testIDs (`gallery-item-<id>`, `<id>-screen`) and e2e spec names */
  id: string;
  title: string;
  group: string;
  Screen: ComponentType;
}
