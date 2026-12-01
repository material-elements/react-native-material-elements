import { ColorRoles, SeedTheme } from './seedTheme';
import { ThemeDimensions, ThemeVersion, ThemeVersionConfig } from './theme';
import { getThemeVersion } from './versions';

type ColorTokens = Record<string, Record<string, string>>;

/**
 * Plain JSON-serialisable representation of a theme, to use outside React Native (docs, design tools, CSS pipelines).
 */
export interface ThemeTokens {
  name: string;
  colors: { light: ColorTokens; dark: ColorTokens };
  dimensions: ThemeDimensions;
  /** Material You color roles, only present for themes created with `createThemeFromSeed` */
  roles?: { light: ColorRoles; dark: ColorRoles };
}

/**
 * Exports the design tokens of a theme as a plain object that survives `JSON.stringify` / `JSON.parse`.
 * Accepts a theme version (`'v1'` ... `'v5'`) or a theme created with `createTheme` / `createThemeFromSeed`,
 * unknown versions fall back to the default theme.
 *
 * @example
 * ```ts
 * const tokens = themeToTokens('v2');
 * tokens.colors.light.primary['500']; // '#6750A4'
 * tokens.dimensions.spacing.xs;
 *
 * const json = JSON.stringify(themeToTokens(createThemeFromSeed('#0061A4')), null, 2);
 * ```
 */
export const themeToTokens = (theme: ThemeVersion | ThemeVersionConfig | SeedTheme): ThemeTokens => {
  const config = typeof theme === 'string' ? getThemeVersion(theme) : theme;
  const tokens: ThemeTokens = {
    name: config.name,
    colors: { light: config.light.colors, dark: config.dark.colors },
    dimensions: config.dimensions,
  };

  if ('roles' in config) {
    tokens.roles = (config as SeedTheme).roles;
  }

  return JSON.parse(JSON.stringify(tokens));
};
