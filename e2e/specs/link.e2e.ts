import { expectText, forEachDesign, scrollAndTap, screenshot } from '../helpers';

const VARIANTS = ['primary', 'secondary', 'success', 'error', 'info', 'warning', 'gray', 'lightGray'];

// Links nested in a sentence are part of the parent text on the native side, so only the standalone links are tapped
forEachDesign('link', 'Link', design => {
  it('presses the basic links without opening a URL', async () => {
    await expectText('link-basic-count', '0');
    await scrollAndTap('link-basic');
    await expectText('link-basic-last', 'basic');
    await scrollAndTap('link-no-href');
    await expectText('link-basic-last', 'no-href');
    await expectText('link-basic-count', '2');
    await screenshot(`link-${design}-basic`);
  });

  it('shows the link inside a sentence', async () => {
    await expectText('link-inline-count', '0');
    await screenshot(`link-${design}-inline`);
  });

  it('presses every variant', async () => {
    for (const variant of VARIANTS) {
      await scrollAndTap(`link-variant-${variant}`);
      await expectText('link-variants-last', variant);
    }
    await expectText('link-variants-count', String(VARIANTS.length));
    await screenshot(`link-${design}-variants`);
  });

  it('presses the underlined, plain and colored links', async () => {
    await scrollAndTap('link-underline');
    await expectText('link-style-last', 'underline');
    await scrollAndTap('link-no-underline');
    await expectText('link-style-last', 'no-underline');
    await scrollAndTap('link-custom-color');
    await expectText('link-style-last', 'custom-color');
    await screenshot(`link-${design}-style`);
  });

  it('presses the typography variations', async () => {
    for (const variation of ['body1', 'h4', 'h2']) {
      await scrollAndTap(`link-${variation}`);
      await expectText('link-typography-last', variation);
    }
    await screenshot(`link-${design}-typography`);
  });

  it('ignores presses on the disabled link', async () => {
    await scrollAndTap('link-disabled');
    await expectText('link-disabled-count', '0');
    await screenshot(`link-${design}-disabled`);
  });
});
