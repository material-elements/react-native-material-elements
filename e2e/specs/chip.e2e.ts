import { expectText, forEachDesign, scrollAndTap, screenshot } from '../helpers';

const COLORS = ['primary', 'secondary', 'success', 'error', 'info', 'warning', 'gray', 'lightGray'];

forEachDesign('chip', 'Chip', design => {
  it('presses the variants', async () => {
    await expectText('chip-variants-count', '0');
    await scrollAndTap('chip-filled');
    await expectText('chip-variants-last', 'filled');
    await scrollAndTap('chip-outlined');
    await expectText('chip-variants-last', 'outlined');
    await scrollAndTap('chip-square');
    await expectText('chip-variants-last', 'square');
    await scrollAndTap('chip-square-outlined');
    await expectText('chip-variants-last', 'square-outlined');
    await expectText('chip-variants-count', '4');
    await screenshot(`chip-${design}-variants`);
  });

  it.each(['filled', 'outlined'])('presses every %s color', async variant => {
    for (const color of COLORS) {
      await scrollAndTap(`chip-color-${variant}-${color}`);
      await expectText(`chip-colors-${variant}-last`, color);
    }
    await expectText(`chip-colors-${variant}-count`, String(COLORS.length));
    await screenshot(`chip-${design}-colors-${variant}`);
  });

  it('presses the chips with icons', async () => {
    await scrollAndTap('chip-start-icon');
    await expectText('chip-icons-last', 'start-icon');
    await scrollAndTap('chip-end-icon');
    await expectText('chip-icons-last', 'end-icon');
    await scrollAndTap('chip-both-icons');
    await expectText('chip-icons-last', 'both-icons');
    await screenshot(`chip-${design}-icons`);
  });

  it('toggles the filter chips', async () => {
    await expectText('chip-selected', 'none');
    await scrollAndTap('chip-filter-music');
    await scrollAndTap('chip-filter-books');
    await expectText('chip-selected', 'Music,Books');
    await screenshot(`chip-${design}-filters-selected`);
    await scrollAndTap('chip-filter-music');
    await expectText('chip-selected', 'Books');
  });

  it('deletes a chip with its end icon', async () => {
    await scrollAndTap('chip-tag-native-delete');
    await expectText('chip-deleted', 'Native');
    await expectText('chip-tags', 'React,Material');
    await screenshot(`chip-${design}-tag-deleted`);
    await scrollAndTap('chip-reset');
    await expectText('chip-tags', 'React,Native,Material');
  });

  it('ignores presses on disabled chips', async () => {
    await scrollAndTap('chip-disabled-filled');
    await scrollAndTap('chip-disabled-outlined');
    await expectText('chip-disabled-presses', '0');
    await screenshot(`chip-${design}-disabled`);
  });

  it('presses the long chip', async () => {
    await scrollAndTap('chip-long');
    await expectText('chip-long-last', 'long');
    await screenshot(`chip-${design}-long`);
  });
});
