import { expectExists, forEachDesign, screenshot, scrollToTop, withoutSynchronization } from '../helpers';
import { expectText, expectVisible, scrollAndTap } from '../scrollAnywhere';

const DEMOS = ['text', 'avatar', 'card', 'shapes', 'custom'];

forEachDesign('skeleton', 'Skeleton', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('starts with the loaded content', async () => {
    await expectText('skeleton-state', 'loaded');
    await expectVisible('skeleton-text-loaded');
    await screenshot(`skeleton-${design}-loaded`);
  });

  it('shows every skeleton while loading and the content again afterwards', async () => {
    // The pulse animation never ends, Detox must not wait for the app to become idle
    await withoutSynchronization(async () => {
      await scrollAndTap('skeleton-toggle');
      await expectText('skeleton-state', 'loading');

      for (const demo of DEMOS) {
        await expectVisible(`skeleton-demo-${demo}`);
      }
      for (const id of ['text-title', 'text-line-1', 'avatar-circle', 'card-media', 'shape-circle', 'shape-pill']) {
        await expectExists(`skeleton-${id}`);
      }
      await screenshot(`skeleton-${design}-loading-top`);

      await expectVisible('skeleton-custom-slow');
      await screenshot(`skeleton-${design}-loading-bottom`);

      await scrollToTop();
      await scrollAndTap('skeleton-toggle');
      await expectText('skeleton-state', 'loaded');
      await expectExists('skeleton-text-loaded');
    });
  });
});
