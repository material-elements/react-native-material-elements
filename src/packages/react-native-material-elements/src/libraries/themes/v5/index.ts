import { ThemeVersionConfig } from '../theme';
import { createDarkTheme } from '../versionUtils';
import { initialLightTheme } from '../v1/colors';
import { palettes } from './palettes';
import { dimensions } from './sizes';

const colors = { ...initialLightTheme, ...palettes };

/**
 * High contrast: every `500` shade reaches at least 4.5:1 on white (WCAG AA) and `600` and darker reach 7:1 (AAA), with larger text,
 * heavier font weights and roomier spacing. The warning color (`yellow`) stays bright and is meant to carry dark text.
 */
export const themeV5: ThemeVersionConfig = {
  name: 'High Contrast',
  light: { colors },
  dark: { colors: createDarkTheme(colors) },
  dimensions,
};
