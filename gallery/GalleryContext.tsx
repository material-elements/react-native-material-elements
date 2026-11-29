import React, { createContext, useContext } from 'react';
import { Design, ThemeVersion } from '../src/packages/react-native-material-elements';

export type GalleryMode = 'light' | 'dark';

export interface GalleryState {
  design: Design;
  themeVersion: ThemeVersion;
  mode: GalleryMode;
}

export const DEFAULT_GALLERY_STATE: GalleryState = { design: 'material', themeVersion: 'v1', mode: 'light' };

export interface GalleryContextValue extends GalleryState {
  setDesign: (design: Design) => void;
  setThemeVersion: (version: ThemeVersion) => void;
  setMode: (mode: GalleryMode) => void;
}

export const GalleryContext = createContext<GalleryContextValue>({
  ...DEFAULT_GALLERY_STATE,
  setDesign: () => undefined,
  setThemeVersion: () => undefined,
  setMode: () => undefined,
});

export const useGallery = () => useContext(GalleryContext);

export interface GalleryColors {
  background: string;
  surface: string;
  text: string;
  secondaryText: string;
  sectionTitle: string;
  chip: string;
  chipText: string;
  chipSelected: string;
  chipSelectedText: string;
}

const lightColors: GalleryColors = {
  background: '#F2F2F7',
  surface: '#FFFFFF',
  text: '#000000',
  secondaryText: '#6C6C70',
  sectionTitle: '#3C3C43',
  chip: '#E5E5EA',
  chipText: '#000000',
  chipSelected: '#007AFF',
  chipSelectedText: '#FFFFFF',
};

const darkColors: GalleryColors = {
  background: '#000000',
  surface: '#1C1C1E',
  text: '#FFFFFF',
  secondaryText: '#8E8E93',
  sectionTitle: '#EBEBF5',
  chip: '#2C2C2E',
  chipText: '#FFFFFF',
  chipSelected: '#0A84FF',
  chipSelectedText: '#FFFFFF',
};

/** Neutral colors of the gallery chrome (backgrounds, titles), independent of the library theme under test. */
export const useGalleryColors = (): GalleryColors => (useContext(GalleryContext).mode === 'dark' ? darkColors : lightColors);

export const GalleryProvider = ({
  children,
  initialState,
}: {
  children: React.ReactNode;
  initialState?: Partial<GalleryState>;
}) => {
  const [state, setState] = React.useState<GalleryState>({ ...DEFAULT_GALLERY_STATE, ...initialState });

  const value = React.useMemo<GalleryContextValue>(
    () => ({
      ...state,
      setDesign: design => setState(previous => ({ ...previous, design })),
      setThemeVersion: themeVersion => setState(previous => ({ ...previous, themeVersion })),
      setMode: mode => setState(previous => ({ ...previous, mode })),
    }),
    [state],
  );

  return <GalleryContext.Provider value={value}>{children}</GalleryContext.Provider>;
};
