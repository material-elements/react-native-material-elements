import { by, element, waitFor as detoxWaitFor } from 'detox';
import { expectExists, expectNotExists, expectNotVisible, forEachDesign, screenshot, scrollToTop } from '../helpers';
import { expectText, scrollAndTap } from '../scrollAnywhere';

const expectVisibleSoon = async (id: string) => {
  await detoxWaitFor(element(by.id(id)))
    .toBeVisible()
    .withTimeout(10000);
};

const expectHiddenSoon = async (id: string) => {
  await detoxWaitFor(element(by.id(id)))
    .not.toBeVisible()
    .withTimeout(10000);
};

forEachDesign('collapse', 'Collapse', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('starts collapsed', async () => {
    await expectText('collapse-basic-state', 'closed');
    await expectText('collapse-basic-end', 'none');
    await expectNotVisible('collapse-basic-text');
    await screenshot(`collapse-${design}-default`);
  });

  it('expands and collapses the basic collapse', async () => {
    await scrollAndTap('collapse-toggle');
    await expectVisibleSoon('collapse-basic-text');
    await expectText('collapse-basic-state', 'open');
    await expectText('collapse-basic-end', 'opened');
    await screenshot(`collapse-${design}-expanded`);
    await scrollToTop();
    await scrollAndTap('collapse-toggle');
    await expectHiddenSoon('collapse-basic-text');
    await expectText('collapse-basic-end', 'closed');
  });

  it('keeps a preview with the collapsed height', async () => {
    await scrollAndTap('collapse-peek-toggle');
    await expectText('collapse-peek-state', 'open');
    await expectVisibleSoon('collapse-peek-text');
    await screenshot(`collapse-${design}-peek`);
  });

  it('unmounts the content when it is closed', async () => {
    await expectNotExists('collapse-unmount-text');
    await scrollAndTap('collapse-unmount-toggle');
    await expectExists('collapse-unmount-text');
    await expectVisibleSoon('collapse-unmount-text');
    await scrollAndTap('collapse-unmount-toggle');
    await expectNotExists('collapse-unmount-text');
  });

  it('expands with a custom duration', async () => {
    await scrollAndTap('collapse-slow-toggle');
    await expectVisibleSoon('collapse-slow-text');
    await expectText('collapse-slow-state', 'open');
  });

  it('toggles independent sections', async () => {
    await expectText('collapse-sections-open', '1');
    await scrollAndTap('collapse-section-0-toggle');
    await expectHiddenSoon('collapse-section-0-text');
    await scrollAndTap('collapse-section-1-toggle');
    await expectVisibleSoon('collapse-section-1-text');
    await scrollAndTap('collapse-section-2-toggle');
    await expectVisibleSoon('collapse-section-2-text');
    await expectText('collapse-sections-open', '2');
    await screenshot(`collapse-${design}-sections`);
  });

  it('resets the collapses', async () => {
    await scrollAndTap('collapse-reset');
    await expectText('collapse-basic-state', 'closed');
    await expectText('collapse-basic-end', 'none');
    await expectText('collapse-sections-open', '1');
  });
});
