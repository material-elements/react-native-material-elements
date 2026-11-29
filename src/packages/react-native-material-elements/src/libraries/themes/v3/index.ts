import { ThemeVersionConfig } from '../theme';
import { createDarkTheme } from '../versionUtils';
import { initialLightTheme } from '../v1/colors';
import { palettes } from './palettes';
import { dimensions } from './sizes';

const colors = { ...initialLightTheme, ...palettes };

/**
 * iOS: the iOS system colors (`500` is the system color, `gray` / `white` are the iOS system grays) and the Dynamic Type scale.
 * Combine it with the `ios` design for a full iOS look.
 */
export const themeV3: ThemeVersionConfig = {
  name: 'iOS',
  light: { colors },
  dark: { colors: createDarkTheme(colors) },
  dimensions,
};
