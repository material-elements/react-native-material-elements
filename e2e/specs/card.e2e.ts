import { forEachDesign, screenshot, scrollToTop } from '../helpers';
import { expectText, expectVisible, scrollAndTap } from '../scrollAnywhere';

forEachDesign('card', 'Card', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('renders every card variant', async () => {
    for (const id of ['default', 'outlined', 'custom']) {
      await expectVisible(`card-${id}`);
    }
    await screenshot(`card-${design}-variants`);

    await expectVisible('card-media-card');
    await expectVisible('card-avatar');
    await expectVisible('card-media');
    await expectVisible('card-action-share');
    await screenshot(`card-${design}-media`);

    await expectVisible('card-long-text');
    await screenshot(`card-${design}-long`);
  });

  it('presses the card actions', async () => {
    await expectText('card-last-action', 'none');
    await scrollAndTap('card-action-share');
    await expectText('card-last-action', 'share');
    await expectText('card-action-count', '1');
    await scrollAndTap('card-action-more');
    await expectText('card-last-action', 'more');
    await expectText('card-action-count', '2');
    await scrollAndTap('card-action-disabled');
    await expectText('card-last-action', 'more');
    await expectText('card-action-count', '2');
    await screenshot(`card-${design}-actions`);
  });

  it('toggles the like action', async () => {
    await expectText('card-liked', 'false');
    await scrollAndTap('card-action-like');
    await expectText('card-liked', 'true');
    await screenshot(`card-${design}-liked`);
    await scrollAndTap('card-action-like');
    await expectText('card-liked', 'false');
  });
});
