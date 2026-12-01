import { clampValue, getOnColor, hexToHsl, hslToHex, normalizeHex } from './colorUtils';
import { buildTheme } from './themeBuilder';
import { ColorShades, Theme, ThemeVersion, ThemeVersionConfig } from './theme';
import { createDarkTheme } from './versionUtils';

/** Seed used when the given seed color is missing or invalid (the Material You baseline purple). */
export const DEFAULT_SEED_COLOR = '#6750A4';

const SHADES = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'] as const;
const LIGHTNESS: Record<(typeof SHADES)[number], number> = {
  50: 0.96,
  100: 0.92,
  200: 0.84,
  300: 0.74,
  400: 0.62,
  500: 0.5,
  600: 0.42,
  700: 0.34,
  800: 0.24,
  900: 0.14,
};

/**
 * Material You like color roles of one scheme, every value is a `#RRGGBB` color.
 */
export type ColorRoles = {
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  secondary: string;
  onSecondary: string;
  secondaryContainer: string;
  onSecondaryContainer: string;
  tertiary: string;
  onTertiary: string;
  tertiaryContainer: string;
  onTertiaryContainer: string;
  error: string;
  onError: string;
  errorContainer: string;
  onErrorContainer: string;
  background: string;
  onBackground: string;
  surface: string;
  onSurface: string;
  surfaceVariant: string;
  onSurfaceVariant: string;
  outline: string;
  outlineVariant: string;
};

export interface CreateThemeFromSeedOptions {
  /** Display name of the theme, defaults to `Seed <color>` */
  name?: string;
  /** Theme the size tokens (and every palette that is not derived from the seed) are taken from, defaults to `v2` */
  base?: ThemeVersion | ThemeVersionConfig;
  /** Color of the `red` (error) palette, defaults to a red tuned to the seed hue */
  errorColor?: string;
}

/**
 * A theme created from a seed color. It can be used as a regular theme (`ThemeProvider` `theme` prop)
 * and additionally exposes the Material You color roles of the light and dark schemes.
 */
export interface SeedTheme extends ThemeVersionConfig {
  /** The normalized seed color the palettes were derived from */
  seed: string;
  roles: { light: ColorRoles; dark: ColorRoles };
}

type TonalPalette = { hue: number; saturation: number };
type PaletteName = 'primary' | 'secondary' | 'tertiary' | 'error' | 'neutral' | 'neutralVariant';
type SeedPalettes = Record<PaletteName, ColorShades>;
type Shade = (typeof SHADES)[number];
type SchemeShades = Record<
  'main' | 'container' | 'onContainer' | 'surface' | 'onSurface' | 'variant' | 'onVariant' | 'outline' | 'outlineVariant',
  Shade
>;

const DEFAULT_ERROR_COLOR = '#B3261E';

// The shade each role uses, the light scheme follows the `500` main shade convention of the theme versions.
const SCHEME_SHADES: Record<'light' | 'dark', SchemeShades> = {
  light: {
    main: '500',
    container: '100',
    onContainer: '900',
    surface: '50',
    onSurface: '900',
    variant: '100',
    onVariant: '700',
    outline: '400',
    outlineVariant: '200',
  },
  dark: {
    main: '200',
    container: '700',
    onContainer: '100',
    surface: '900',
    onSurface: '100',
    variant: '700',
    onVariant: '200',
    outline: '400',
    outlineVariant: '700',
  },
};

const createPalette = ({ hue, saturation }: TonalPalette): ColorShades => {
  const palette = {} as ColorShades;
  SHADES.forEach(shade => {
    palette[shade] = hslToHex({ h: hue, s: saturation, l: LIGHTNESS[shade] });
  });
  return palette;
};

const createPalettes = (seed: string, errorColor: string): SeedPalettes => {
  const { h, s } = hexToHsl(seed);
  const error = hexToHsl(errorColor);

  return {
    primary: createPalette({ hue: h, saturation: clampValue(s, 0, 0.9) }),
    secondary: createPalette({ hue: h, saturation: clampValue(s * 0.4, 0, 0.5) }),
    tertiary: createPalette({ hue: h + 60, saturation: clampValue(s * 0.7, 0, 0.7) }),
    error: createPalette({ hue: error.h, saturation: error.s }),
    neutral: createPalette({ hue: h, saturation: 0.06 }),
    neutralVariant: createPalette({ hue: h, saturation: 0.12 }),
  };
};

const createAccentRoles = (palette: ColorShades, shades: SchemeShades) => ({
  main: palette[shades.main],
  on: getOnColor(palette[shades.main]),
  container: palette[shades.container],
  onContainer: palette[shades.onContainer],
});

const createRoles = (palettes: SeedPalettes, scheme: 'light' | 'dark'): ColorRoles => {
  const shades = SCHEME_SHADES[scheme];
  const primary = createAccentRoles(palettes.primary, shades);
  const secondary = createAccentRoles(palettes.secondary, shades);
  const tertiary = createAccentRoles(palettes.tertiary, shades);
  const error = createAccentRoles(palettes.error, shades);
  const surface = palettes.neutral[shades.surface];
  const onSurface = palettes.neutral[shades.onSurface];

  return {
    primary: primary.main,
    onPrimary: primary.on,
    primaryContainer: primary.container,
    onPrimaryContainer: primary.onContainer,
    secondary: secondary.main,
    onSecondary: secondary.on,
    secondaryContainer: secondary.container,
    onSecondaryContainer: secondary.onContainer,
    tertiary: tertiary.main,
    onTertiary: tertiary.on,
    tertiaryContainer: tertiary.container,
    onTertiaryContainer: tertiary.onContainer,
    error: error.main,
    onError: error.on,
    errorContainer: error.container,
    onErrorContainer: error.onContainer,
    background: surface,
    onBackground: onSurface,
    surface,
    onSurface,
    surfaceVariant: palettes.neutralVariant[shades.variant],
    onSurfaceVariant: palettes.neutralVariant[shades.onVariant],
    outline: palettes.neutralVariant[shades.outline],
    outlineVariant: palettes.neutralVariant[shades.outlineVariant],
  };
};

/**
 * Derives a Material You like light and dark theme from a seed color, using pure JS (an HSL tonal palette approximation).
 *
 * The seed drives the `primary` palette, `secondary` and `accent` (tertiary) are its muted and hue shifted variants,
 * `gray` and `blueGrey` are the neutral palettes used for surfaces and outlines and `red` is the error palette.
 * Every other palette and the size tokens come from `options.base` (default `v2`).
 * The dark theme reverses the shades of the derived palettes, the same rule used by the theme versions.
 * An invalid seed (not a `#RGB` / `#RRGGBB` string) falls back to the Material You baseline purple `#6750A4`.
 *
 * @example
 * ```tsx
 * const theme = createThemeFromSeed('#0061A4');
 *
 * <ThemeProvider theme={theme}>{children}</ThemeProvider>
 *
 * theme.roles.light.primary; // the primary color of the light scheme
 * theme.roles.dark.onSurface; // the text color on surfaces in the dark scheme
 * ```
 */
export const createThemeFromSeed = (seedColor: string, options: CreateThemeFromSeedOptions = {}): SeedTheme => {
  const seed = normalizeHex(seedColor) ?? DEFAULT_SEED_COLOR;
  const palettes = createPalettes(seed, normalizeHex(options.errorColor) ?? DEFAULT_ERROR_COLOR);
  const light = {
    primary: palettes.primary,
    secondary: palettes.secondary,
    accent: palettes.tertiary,
    gray: palettes.neutral,
    blueGrey: palettes.neutralVariant,
    red: palettes.error,
  };
  const theme = buildTheme(
    {
      name: options.name ?? `Seed ${seed}`,
      light: { colors: light },
      dark: { colors: createDarkTheme(light as Theme) },
    },
    options.base ?? 'v2',
  );

  return { ...theme, seed, roles: { light: createRoles(palettes, 'light'), dark: createRoles(palettes, 'dark') } };
};
