import { ThemeVersionConfig } from '../theme';
import { createDarkTheme } from '../versionUtils';
import { initialLightTheme } from '../v1/colors';
import { palettes } from './palettes';
import { dimensions } from './sizes';

const colors = { ...initialLightTheme, ...palettes };

/**
 * Modern: a flat, neutral palette with slate grays, tight headings and generous whitespace.
 */
export const themeV4: ThemeVersionConfig = {
  name: 'Modern',
  light: { colors },
  dark: { colors: createDarkTheme(colors) },
  dimensions,
};
