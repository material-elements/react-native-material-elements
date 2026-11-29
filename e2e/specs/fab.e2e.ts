import { expectText, forEachDesign, scrollAndTap, screenshot } from '../helpers';

const COLORS = ['primary', 'secondary', 'success', 'error', 'info', 'warning', 'gray', 'lightGray'];
const SIZES = ['small', 'medium', 'large'];

forEachDesign('fab', 'Fab', design => {
  it('presses the floating buttons of every position', async () => {
    await expectText('fab-positions-count', '0');
    await scrollAndTap('fab-left');
    await expectText('fab-positions-last', 'left');
    await scrollAndTap('fab-center');
    await expectText('fab-positions-last', 'center');
    await scrollAndTap('fab-right');
    await expectText('fab-positions-last', 'right');
    await expectText('fab-positions-count', '3');
    await screenshot(`fab-${design}-positions`);
  });

  it('presses the offset button', async () => {
    await scrollAndTap('fab-offset');
    await expectText('fab-offset-last', 'offset');
    await screenshot(`fab-${design}-offset`);
  });

  it('presses every size', async () => {
    for (const size of SIZES) {
      await scrollAndTap(`fab-size-${size}`);
      await expectText('fab-sizes-last', size);
    }
    await screenshot(`fab-${design}-sizes`);
  });

  it('presses every color', async () => {
    for (const color of COLORS) {
      await scrollAndTap(`fab-color-${color}`);
      await expectText('fab-colors-last', color);
    }
    await expectText('fab-colors-count', String(COLORS.length));
    await screenshot(`fab-${design}-colors`);
  });

  it('presses the extended buttons', async () => {
    for (const size of SIZES) {
      await scrollAndTap(`fab-extended-${size}`);
      await expectText('fab-extended-last', size);
    }
    await scrollAndTap('fab-extended-label');
    await expectText('fab-extended-last', 'label-only');
    await screenshot(`fab-${design}-extended`);
  });

  it('ignores presses on disabled buttons', async () => {
    await scrollAndTap('fab-disabled');
    await scrollAndTap('fab-disabled-extended');
    await expectText('fab-disabled-count', '0');
    await screenshot(`fab-${design}-disabled`);
  });
});
