import { by, element, expect as detoxExpect } from 'detox';
import { forEachDesign, screenshot, scrollToTop } from '../helpers';
import { expectText, expectVisible, scrollAndTap } from '../scrollAnywhere';

forEachDesign('app-bar', 'AppBar', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('renders every bar inside the screen content', async () => {
    for (const id of ['title-only', 'actions', 'with-title', 'colored', 'long-title']) {
      await expectVisible(`app-bar-${id}`);
    }
    await expectVisible('app-bar-colored-title');
    await screenshot(`app-bar-${design}-bars`);
  });

  it('shows the string titles', async () => {
    await expectVisible('app-bar-title-only');
    await detoxExpect(element(by.text('Inbox').withAncestor(by.id('app-bar-title-only')))).toBeVisible();
    await expectVisible('app-bar-with-title');
    await detoxExpect(element(by.text('Messages').withAncestor(by.id('app-bar-with-title')))).toBeVisible();
  });

  it('presses the actions of the bars', async () => {
    await expectText('app-bar-last-action', 'none');
    await scrollAndTap('app-bar-back');
    await expectText('app-bar-last-action', 'back');
    await scrollAndTap('app-bar-edit');
    await expectText('app-bar-last-action', 'edit');
    await scrollAndTap('app-bar-menu');
    await expectText('app-bar-last-action', 'menu');
    await scrollAndTap('app-bar-compose');
    await expectText('app-bar-last-action', 'compose');
    await scrollAndTap('app-bar-done');
    await expectText('app-bar-last-action', 'done');
    await scrollAndTap('app-bar-long-action');
    await expectText('app-bar-last-action', 'go');
    await expectText('app-bar-action-count', '6');
    await screenshot(`app-bar-${design}-actions-pressed`);
  });
});
