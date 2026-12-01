import { contrastRatio, getOnColor, hexToHsl, hslToHex, normalizeHex } from '../colorUtils';

describe('colorUtils', () => {
  describe('normalizeHex', () => {
    it.each([
      ['#abc', '#AABBCC'],
      ['abc', '#AABBCC'],
      ['  #6750a4 ', '#6750A4'],
      ['6750A4', '#6750A4'],
    ])('normalizes %s', (input, expected) => {
      expect(normalizeHex(input)).toBe(expected);
    });

    it.each([['#12345'], ['#GGGGGG'], [''], ['red'], [undefined], [null], [12], [{}]])('rejects %p', input => {
      expect(normalizeHex(input)).toBeUndefined();
    });
  });

  describe('hexToHsl / hslToHex', () => {
    it.each([
      ['#FF0000', 0],
      ['#00FF00', 120],
      ['#0000FF', 240],
      ['#FF00FF', 300],
    ])('reads the hue of %s', (hex, hue) => {
      expect(hexToHsl(hex).h).toBeCloseTo(hue, 0);
    });

    it('reads grays without hue and saturation', () => {
      expect(hexToHsl('#808080')).toEqual({ h: 0, s: 0, l: 128 / 255 });
    });

    it.each(['#6750A4', '#FF0000', '#00FF00', '#0000FF', '#FFFFFF', '#000000', '#808080', '#F4AB00'])('round trips %s', hex => {
      expect(hslToHex(hexToHsl(hex))).toBe(hex);
    });

    it('wraps the hue and clamps saturation and lightness', () => {
      expect(hslToHex({ h: -120, s: 1, l: 0.5 })).toBe(hslToHex({ h: 240, s: 1, l: 0.5 }));
      expect(hslToHex({ h: 480, s: 1, l: 0.5 })).toBe(hslToHex({ h: 120, s: 1, l: 0.5 }));
      expect(hslToHex({ h: 0, s: 5, l: 5 })).toBe('#FFFFFF');
      expect(hslToHex({ h: 0, s: -1, l: -1 })).toBe('#000000');
    });
  });

  describe('contrast', () => {
    it('computes the WCAG contrast ratio', () => {
      expect(contrastRatio('#FFFFFF', '#000000')).toBeCloseTo(21, 5);
      expect(contrastRatio('#777777', '#777777')).toBeCloseTo(1, 5);
    });

    it('picks the readable content color', () => {
      expect(getOnColor('#000000')).toBe('#FFFFFF');
      expect(getOnColor('#FFFFFF')).toBe('#1C1B1F');
      expect(getOnColor('#FFFFFF', '#fff', '#000')).toBe('#000');
    });
  });
});
