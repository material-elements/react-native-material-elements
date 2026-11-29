import { by, element, waitFor as detoxWaitFor } from 'detox';
import { expectText, forEachDesign, scrollAndTap, scrollTo, scrollToTop, screenshot, withoutSynchronization } from '../helpers';

const COLORS = ['primary', 'secondary', 'success', 'error', 'info', 'warning', 'gray', 'lightGray'];

// Polls the text of an element, used while the synchronization is disabled
const eventuallyHasText = (id: string, text: string) =>
  detoxWaitFor(element(by.id(id)))
    .toHaveText(text)
    .withTimeout(10000);

forEachDesign('button', 'Button', design => {
  it('counts every press and shows the value on screen', async () => {
    await scrollAndTap('button-contained');
    await expectText('button-pressed', '1');
    await scrollAndTap('button-contained');
    await expectText('button-pressed', '2');
    await screenshot(`button-${design}-pressed`);
  });

  it('presses the outlined and text buttons', async () => {
    await scrollAndTap('button-outlined');
    await expectText('button-variations-last', 'outlined');
    await scrollAndTap('button-text');
    await expectText('button-variations-last', 'text');
    await expectText('button-variations-count', '2');
    await screenshot(`button-${design}-variations`);
  });

  it.each(['contained', 'outlined', 'text'])('presses the %s colors', async variation => {
    for (const color of COLORS) {
      await scrollAndTap(`button-color-${variation}-${color}`);
      await expectText(`button-colors-${variation}-last`, color);
    }
    await expectText(`button-colors-${variation}-count`, String(COLORS.length));
    await screenshot(`button-${design}-colors-${variation}`);
  });

  it('presses every size', async () => {
    await scrollAndTap('button-size-contained-small');
    await expectText('button-sizes-last', 'contained-small');
    await scrollAndTap('button-size-outlined-medium');
    await expectText('button-sizes-last', 'outlined-medium');
    await scrollAndTap('button-size-text-large');
    await expectText('button-sizes-last', 'text-large');
    await expectText('button-sizes-count', '3');
    await screenshot(`button-${design}-sizes`);
  });

  it('presses the square buttons', async () => {
    await scrollAndTap('button-square');
    await expectText('button-shape-last', 'square');
    await scrollAndTap('button-square-outlined');
    await expectText('button-shape-last', 'square-outlined');
    await screenshot(`button-${design}-shape`);
  });

  it('presses the buttons with icons', async () => {
    await scrollAndTap('button-start-icon');
    await expectText('button-icons-last', 'start-icon');
    await scrollAndTap('button-end-icon');
    await expectText('button-icons-last', 'end-icon');
    await scrollAndTap('button-both-icons');
    await expectText('button-icons-last', 'both-icons');
    await scrollAndTap('button-icon-text');
    await expectText('button-icons-last', 'icon-text');
    await screenshot(`button-${design}-icons`);
  });

  it('presses the icon buttons', async () => {
    await scrollAndTap('button-icon-rounded');
    await expectText('button-icon-button-last', 'rounded');
    await scrollAndTap('button-icon-square');
    await expectText('button-icon-button-last', 'square');
    await expectText('button-icon-button-count', '2');
    await screenshot(`button-${design}-icon-buttons`);
  });

  it('presses the full width buttons', async () => {
    await scrollAndTap('button-full-width');
    await expectText('button-full-width-last', 'contained');
    await scrollAndTap('button-full-width-outlined');
    await expectText('button-full-width-last', 'outlined');
    await screenshot(`button-${design}-full-width`);
  });

  it('ignores presses on disabled buttons', async () => {
    await scrollAndTap('button-disabled-contained');
    await scrollAndTap('button-disabled-outlined');
    await scrollAndTap('button-disabled-text');
    await expectText('button-disabled-presses', '0');
    await screenshot(`button-${design}-disabled`);
  });

  it('ignores presses while loading', async () => {
    await scrollAndTap('button-loading-toggle');
    await withoutSynchronization(async () => {
      await eventuallyHasText('button-loading-value', 'on');
      await scrollTo('button-loading-presses');
      await element(by.id('button-loading-contained')).tap();
      await element(by.id('button-loading-outlined')).tap();
      await eventuallyHasText('button-loading-presses', '0');
      await screenshot(`button-${design}-loading`);
      await element(by.id('button-loading-toggle')).tap();
      await eventuallyHasText('button-loading-value', 'off');
    });
    await expectText('button-loading-presses', '0');
  });

  it('toggles the switch', async () => {
    await expectText('button-switch-value', 'off');
    await scrollAndTap('button-switch');
    await expectText('button-switch-value', 'on');
    await screenshot(`button-${design}-switch-on`);
    await scrollToTop();
  });
});
