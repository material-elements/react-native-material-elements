import { forEachDesign, screenshot, scrollToTop, withoutSynchronization } from '../helpers';
import { expectText, expectVisible, scrollAndTap } from '../scrollAnywhere';

const VARIANTS = ['primary', 'secondary', 'success', 'error', 'info', 'warning', 'gray', 'lightGray'];

forEachDesign('progress-bar', 'ProgressBar', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('shows every variant, size and shape', async () => {
    for (const variant of VARIANTS) {
      await expectVisible(`progress-bar-variant-${variant}`);
    }
    await screenshot(`progress-bar-${design}-variants`);

    for (const id of ['size-small', 'size-default', 'size-large', 'no-border', 'empty', 'full', 'custom']) {
      await expectVisible(`progress-bar-${id}`);
    }
    await screenshot(`progress-bar-${design}-sizes`);
  });

  it('follows the controlled value and clamps it', async () => {
    await expectText('progress-bar-value', '40%');
    await scrollAndTap('progress-bar-inc');
    await scrollAndTap('progress-bar-inc');
    await expectText('progress-bar-value', '60%');
    await scrollAndTap('progress-bar-dec');
    await expectText('progress-bar-value', '50%');
    await screenshot(`progress-bar-${design}-50-percent`);

    await scrollAndTap('progress-bar-reset');
    await expectText('progress-bar-value', '0%');
    await scrollAndTap('progress-bar-dec');
    await expectText('progress-bar-value', '0%');

    for (let i = 0; i < 10; i++) {
      await scrollAndTap('progress-bar-inc');
    }
    await expectText('progress-bar-value', '100%');
    await screenshot(`progress-bar-${design}-100-percent`);
  });

  it('runs the indeterminate animation', async () => {
    await expectText('progress-bar-indeterminate-value', 'off');
    await withoutSynchronization(async () => {
      await scrollAndTap('progress-bar-toggle-indeterminate');
      await expectText('progress-bar-indeterminate-value', 'on');
      await expectVisible('progress-bar-indeterminate');
      await screenshot(`progress-bar-${design}-indeterminate`);
      await scrollAndTap('progress-bar-toggle-indeterminate');
      await expectText('progress-bar-indeterminate-value', 'off');
    });
  });
});
