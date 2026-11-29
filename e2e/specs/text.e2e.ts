import { by, element, expect as detoxExpect } from 'detox';
import { forEachDesign, screenshot, scrollTo, scrollToTop } from '../helpers';
import { expectText, scrollAndTap } from '../scrollAnywhere';

forEachDesign('text', 'Text', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('shows every variation', async () => {
    await scrollTo('text-variation-h1');
    await screenshot(`text-${design}-headings`);
    await scrollTo('text-variation-caption');
    await detoxExpect(element(by.id('text-variation-body1'))).toHaveText('body1 - The quick brown fox');
    await detoxExpect(element(by.id('text-variation-caption'))).toHaveText('caption - The quick brown fox');
    await screenshot(`text-${design}-body`);
  });

  it('shows long and truncated content', async () => {
    await scrollTo('text-lines');
    await screenshot(`text-${design}-long`);
  });

  it('toggles the error, active and disabled states', async () => {
    await scrollAndTap('text-toggle-error');
    await scrollAndTap('text-toggle-active');
    await scrollAndTap('text-toggle-disabled');
    await expectText('text-error-value', 'true');
    await expectText('text-active-value', 'true');
    await expectText('text-disabled-value', 'true');
    await screenshot(`text-${design}-state`);
  });

  it('shows colors, styles and truncation', async () => {
    await scrollTo('text-max-length');
    await detoxExpect(element(by.id('text-max-length'))).toHaveText('This sentence is cut...');
    await scrollTo('text-no-gutter');
    await screenshot(`text-${design}-styles`);
  });

  it('counts the presses of the text and resets the states', async () => {
    await scrollAndTap('text-press');
    await scrollAndTap('text-press');
    await expectText('text-pressed', '2');
    await scrollTo('text-helper-default');
    await screenshot(`text-${design}-helper`);
    await scrollAndTap('text-reset');
    await expectText('text-pressed', '0');
    await expectText('text-error-value', 'false');
  });
});
