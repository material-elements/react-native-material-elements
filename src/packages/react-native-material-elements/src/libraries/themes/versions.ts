import { ThemeDimensions, ThemeVersion, ThemeVersionConfig } from './theme';
import { initialDarkTheme, initialLightTheme } from './v1/colors';
import { font, fontWeight, latterSpacing, lineHeight, spacing } from './v1/sizes';
import { themeV2 } from './v2';
import { themeV3 } from './v3';
import { themeV4 } from './v4';
import { themeV5 } from './v5';

export const DEFAULT_THEME_VERSION: ThemeVersion = 'v1';

const v1Dimensions: ThemeDimensions = { font, spacing, latterSpacing, lineHeight, fontWeight };

/**
 * Every available theme version.
 * - `v1`: the default theme
 * - `v2`: Material You (Material 3)
 * - `v3`: iOS
 * - `v4`: Modern flat
 * - `v5`: High contrast
 */
export const themeVersions: Record<ThemeVersion, ThemeVersionConfig> = {
  v1: {
    name: 'Default',
    light: { colors: initialLightTheme },
    dark: { colors: initialDarkTheme },
    dimensions: v1Dimensions,
  },
  v2: themeV2,
  v3: themeV3,
  v4: themeV4,
  v5: themeV5,
};

/**
 * Returns the theme version config, falls back to the default version for unknown values.
 */
export const getThemeVersion = (version?: ThemeVersion): ThemeVersionConfig =>
  themeVersions[version ?? DEFAULT_THEME_VERSION] ?? themeVersions[DEFAULT_THEME_VERSION];
