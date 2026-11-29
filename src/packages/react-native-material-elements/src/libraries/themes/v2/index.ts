import { ThemeVersionConfig } from '../theme';
import { createDarkTheme } from '../versionUtils';
import { initialLightTheme } from '../v1/colors';
import { palettes } from './palettes';
import { dimensions } from './sizes';

const colors = { ...initialLightTheme, ...palettes };

/**
 * Material You (Material 3): tonal palettes where `500` is the M3 primary role, the M3 type scale and a 4dp spacing grid.
 */
export const themeV2: ThemeVersionConfig = {
  name: 'Material You',
  light: { colors },
  dark: { colors: createDarkTheme(colors) },
  dimensions,
};
