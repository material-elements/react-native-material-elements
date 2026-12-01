import merge from 'lodash/merge';
import React, { useMemo } from 'react';
import { ColorSchemeName, useColorScheme } from 'react-native';
import { createContext, useContext } from 'use-context-selector';
import { DEFAULT_DESIGN } from './design';
import { initialDarkTheme, initialLightTheme } from './v1/colors';
import { font, fontWeight, latterSpacing, lineHeight, spacing } from './v1/sizes';
import { buildTheme } from './themeBuilder';
import { DEFAULT_THEME_VERSION, getThemeVersion } from './versions';
import {
  CreateColorShades,
  CreateColorShadesInterface,
  CreateThemeDimensions,
  CreateThemeDimensionsReturnValues,
  CreateThemeType,
  ThemeDimensions,
  ThemeInterface,
  ThemeKeys,
  ThemeOverrides,
  ThemeProviderProps,
  Theme,
  ThemeType,
  ThemeVersion,
  ThemeVersionConfig,
  UseTheme,
} from './theme';

export const themeDimensions: ThemeDimensions = {
  font: font,
  spacing: spacing,
  latterSpacing: latterSpacing,
  lineHeight: lineHeight,
  fontWeight: fontWeight,
};

export const defaultLightTheme = {
  colors: initialLightTheme,
};

export const defaultDarkTheme = {
  colors: initialDarkTheme,
};

export const ThemeContext = createContext<ThemeInterface<ThemeType> | undefined>(undefined);

/**
 * Function to create color shades by merging default theme colors with custom shades
 * @returns ColorShades
 *
 * @example
 * ```tsx
 * const colors = createColorShades({
 *    shades: { 400: '#000000' },
 *    themePropertyName: 'green'
 * })
 */
export const createColorShades = <T extends string>({
  shades,
  themePropertyName,
  themeVersion,
}: CreateColorShadesInterface<T>): CreateColorShades => ({
  ...getThemeVersion(themeVersion).light.colors[themePropertyName as ThemeKeys],
  ...shades,
});

/**
 * Function to create them dimensions by merging the dimensions of a theme version (default `v1`) with custom dimensions.
 * @returns CreateThemeDimensionsReturnValues
 *
 * @example
 * ```tsx
 * const themeDimensions = createThemeDimensions({
 *    spacing: {
 *      xs: 10
 *  },
 * });
 *
 * // based on the iOS theme version
 * const iosDimensions = createThemeDimensions({ spacing: { xs: 10 } }, 'v3');
 */
export const createThemeDimensions = (
  dimensions: CreateThemeDimensions,
  themeVersion?: ThemeVersion,
): CreateThemeDimensionsReturnValues => merge({}, getThemeVersion(themeVersion).dimensions, dimensions);

/**
 * Creates a complete theme (light and dark colors and size tokens) by deep-merging partial overrides on top of a base theme.
 * The base is a theme version (default `v1`) or any theme created before, it is never mutated.
 * The result can be passed to the `theme` prop of the ThemeProvider or reused as the base of another theme.
 * @param overrides ThemeOverrides
 * @param base ThemeVersion | ThemeVersionConfig
 * @returns ThemeVersionConfig
 *
 * @example
 * ```tsx
 * const theme = createTheme({
 *   name: 'Brand',
 *   light: { colors: { primary: { 500: '#6750a4' } } },
 *   dark: { colors: { primary: { 500: '#d0bcff' } } },
 *   dimensions: { spacing: { xs: 6 } },
 * });
 *
 * // on top of the Material You version
 * const m3Theme = createTheme({ light: { colors: { primary: { 500: '#0061a4' } } } }, 'v2');
 *
 * <ThemeProvider theme={theme}>{children}</ThemeProvider>
 * ```
 */
export function createTheme(overrides: ThemeOverrides, base?: ThemeVersion | ThemeVersionConfig): ThemeVersionConfig;
/**
 * Function to create a theme based on the specified mode (light or dark) and additional theme configurations.
 * Merges the base theme of the theme version (default `v1`), either light or dark, with the custom theme configurations
 * @param mode ColorSchemeName
 * @param theme CreateThemeType
 * @param themeVersion ThemeVersion
 * @returns CreateThemeReturnValues
 *
 * @example
 * ```tsx
 * const lightTheme = createTheme('light', {
 * colors: {
 *    green: createColorShades({
 *      shades: { 400: '#000000' },
 *      themePropertyName: 'green'
 *    })
 *  }
 * });
 *
 * // based on the Material You theme version
 * const m3LightTheme = createTheme('light', { colors: { red: { 500: '#ff0000' } } }, 'v2');
 */
export function createTheme<T>(
  mode: ColorSchemeName,
  theme: CreateThemeType & T,
  themeVersion?: ThemeVersion,
): { colors: Theme } & CreateThemeType & T;
export function createTheme<T>(
  modeOrOverrides: ColorSchemeName | ThemeOverrides,
  themeOrBase?: (CreateThemeType & T) | ThemeVersion | ThemeVersionConfig,
  themeVersion?: ThemeVersion,
) {
  if (modeOrOverrides !== null && typeof modeOrOverrides === 'object') {
    return buildTheme(modeOrOverrides, themeOrBase as ThemeVersion | ThemeVersionConfig | undefined);
  }

  const { light, dark } = getThemeVersion(themeVersion);
  return merge({}, modeOrOverrides === 'light' ? light : dark, themeOrBase);
}

/**
 * The ThemeProvider is used to provide theming capabilities to your application, allowing you to switch between light and dark
 * themes and customize various style properties.
 *
 * @param {React.ReactNode} props.children - The child components that will receive theme context.
 * @param {Theme} props.lightTheme - The theme object used in light mode.
 * @param {Theme} props.darkTheme - The theme object used in dark mode.
 * @param {Dimensions} [props.dimensions] - Optional dimensions for theme calculations.
 * @param {ThemeVersionConfig} [props.theme] - A complete theme created with `createTheme(overrides)` or `createThemeFromSeed(seed)`, takes precedence over `themeVersion`.
 * @param {Record<string, any>} [props.components={}] - Custom component styles merged with the theme.
 * @param {'material' | 'ios'} [props.design='material'] - Visual language of every component, individual components can override it with their own `design` prop.
 * @param {'v1' | 'v2' | 'v3' | 'v4' | 'v5'} [props.themeVersion='v1'] - Version of the theme (colors and size tokens). `lightTheme`, `darkTheme` and `dimensions` take precedence over it.
 *
 * @returns {JSX.Element} A ThemeContext provider that wraps the application.
 *
 * @example
 * ```tsx
 * const lightTheme = createTheme('light', {
 * colors: {
 *    green: createColorShades({
 *      shades: { 400: '#000000' },
 *      themePropertyName: 'green'
 *    })
 *  }
 * });
 *
 * const darkTheme = createTheme('light', {
 * colors: {
 *    green: createColorShades({
 *      shades: { 400: '#d54d4d' },
 *      themePropertyName: 'green',
 *    }),
 *  }
 * });
 *
 * const themeDimensions = createThemeDimensions({
 *    spacing: {
 *      xs: 10
 *  },
 * });
 *
 * <ThemeProvider lightTheme={lightTheme} darkTheme={darkTheme} dimensions={themeDimensions}>{children}</ThemeProvider>
 */
export const ThemeProvider = ({
  children,
  lightTheme,
  darkTheme,
  dimensions,
  theme: customTheme,
  components = {},
  mode,
  design = DEFAULT_DESIGN,
  themeVersion = DEFAULT_THEME_VERSION,
}: ThemeProviderProps): JSX.Element => {
  const colorScheme = useColorScheme();

  const themeValues = useMemo(() => {
    let isDark = colorScheme === 'dark';

    if (mode) {
      isDark = mode === 'dark';
    }

    const version = customTheme ?? getThemeVersion(themeVersion);
    const baseTheme = isDark ? darkTheme ?? version.dark : lightTheme ?? version.light;
    const theme = { ...baseTheme, ...(dimensions ?? version.dimensions) };

    return { theme, components, design, isDark, themeVersion };
  }, [colorScheme, darkTheme, lightTheme, dimensions, customTheme, mode, components, design, themeVersion]);

  return <ThemeContext.Provider value={themeValues}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): UseTheme => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('Theme context must be used within a ThemeProvider');
  }
  return context;
};
