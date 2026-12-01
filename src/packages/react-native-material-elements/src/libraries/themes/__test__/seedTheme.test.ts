import { contrastRatio, hexToHsl } from '../colorUtils';
import { createThemeFromSeed, DEFAULT_SEED_COLOR } from '../seedTheme';
import { getThemeVersion } from '../versions';

const shades = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'] as const;
const hex = /^#[0-9A-F]{6}$/;

describe('createThemeFromSeed', () => {
  it('derives the palettes of the existing color tokens from the seed', () => {
    const theme = createThemeFromSeed('#0061A4');
    const { primary, secondary, accent, gray, blueGrey, red } = theme.light.colors;

    [primary, secondary, accent, gray, blueGrey, red].forEach(palette => {
      expect(Object.keys(palette)).toEqual([...shades]);
      Object.values(palette).forEach(color => expect(color).toMatch(hex));
    });
    expect(theme.seed).toBe('#0061A4');
    expect(theme.name).toBe('Seed #0061A4');
    expect(hexToHsl(primary['500']).h).toBeCloseTo(hexToHsl('#0061A4').h, -1);
  });

  it('gets darker from shade 50 to 900', () => {
    const { primary } = createThemeFromSeed('#0061A4').light.colors;
    const lightness = shades.map(shade => hexToHsl(primary[shade]).l);

    expect([...lightness].sort((a, b) => b - a)).toEqual(lightness);
  });

  it('reverses the shades of the derived palettes in the dark theme', () => {
    const theme = createThemeFromSeed('#0061A4');

    shades.forEach((shade, index) => {
      expect(theme.dark.colors.primary[shade]).toBe(theme.light.colors.primary[shades[9 - index]]);
    });
  });

  it('takes the size tokens and the other palettes from the v2 base by default', () => {
    const theme = createThemeFromSeed('#0061A4');
    const base = getThemeVersion('v2');

    expect(theme.dimensions).toEqual(base.dimensions);
    expect(theme.light.colors.green).toEqual(base.light.colors.green);
    expect(theme.dark.colors.green).toEqual(base.dark.colors.green);
  });

  it('supports a different base, a custom name and error color', () => {
    const theme = createThemeFromSeed('#0061A4', { base: 'v3', name: 'Ocean', errorColor: '#ff00ff' });

    expect(theme.name).toBe('Ocean');
    expect(theme.dimensions).toEqual(getThemeVersion('v3').dimensions);
    expect(hexToHsl(theme.light.colors.red['500']).h).toBeCloseTo(300, -1);
  });

  it('supports a theme as the base', () => {
    const base = getThemeVersion('v4');
    expect(createThemeFromSeed('#0061A4', { base }).dimensions).toEqual(base.dimensions);
  });

  it('exposes readable Material You color roles for both schemes', () => {
    const { roles } = createThemeFromSeed('#0061A4');
    const names = Object.keys(roles.light);

    expect(names).toEqual(expect.arrayContaining(['primary', 'onPrimary', 'secondary', 'tertiary', 'surface', 'background']));
    expect(names).toEqual(expect.arrayContaining(['outline', 'outlineVariant', 'error', 'onError', 'onSurface']));
    expect(Object.keys(roles.dark)).toEqual(names);

    (['light', 'dark'] as const).forEach(scheme => {
      const colors = roles[scheme];
      Object.values(colors).forEach(color => expect(color).toMatch(hex));
      expect(contrastRatio(colors.primary, colors.onPrimary)).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(colors.error, colors.onError)).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(colors.surface, colors.onSurface)).toBeGreaterThanOrEqual(7);
      expect(contrastRatio(colors.primaryContainer, colors.onPrimaryContainer)).toBeGreaterThanOrEqual(4.5);
    });
    expect(roles.dark.surface).not.toBe(roles.light.surface);
  });

  it.each([
    ['not a color'],
    [''],
    ['#12'],
    [undefined as unknown as string],
    [null as unknown as string],
    [42 as unknown as string],
  ])('falls back to the default seed for %p', seed => {
    const theme = createThemeFromSeed(seed);

    expect(theme.seed).toBe(DEFAULT_SEED_COLOR);
    expect(theme.light.colors.primary['500']).toMatch(hex);
  });

  it('ignores an invalid error color', () => {
    expect(createThemeFromSeed('#0061A4', { errorColor: 'nope' }).light.colors.red).toEqual(
      createThemeFromSeed('#0061A4').light.colors.red,
    );
  });

  it.each(['#000000', '#FFFFFF', '#808080', '#FFEB3B', 'f44336', '#abc'])('handles the seed %s', seed => {
    const theme = createThemeFromSeed(seed);

    Object.values(theme.light.colors.primary).forEach(color => expect(color).toMatch(hex));
    expect(theme.dark.colors.primary['500']).toBe(theme.light.colors.primary['400']);
  });
});
