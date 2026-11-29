import React from 'react';
import { render } from '@testing-library/react-native';
import { ThemeProvider } from '../../src/packages/react-native-material-elements';
import { GalleryProvider, GalleryState } from '../GalleryContext';

/** Renders a gallery screen inside the providers it gets in the app (gallery state + ThemeProvider). */
export const renderScreen = (Screen: React.ComponentType, state: Partial<GalleryState> = {}) => {
  const { design = 'material', themeVersion = 'v1', mode = 'light' } = state;

  return render(
    <GalleryProvider initialState={{ design, themeVersion, mode }}>
      <ThemeProvider design={design} themeVersion={themeVersion} mode={mode}>
        <Screen />
      </ThemeProvider>
    </GalleryProvider>,
  );
};

export const designs: GalleryState['design'][] = ['material', 'ios'];
