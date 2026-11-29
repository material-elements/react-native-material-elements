import { by, element } from 'detox';
import { forEachDesign, screenshot, scrollToTop } from '../helpers';
import { expectText, expectVisible, scrollAndTap } from '../scrollAnywhere';

forEachDesign('list', 'List', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('renders every list demo', async () => {
    for (const id of ['basic', 'avatars', 'selectable', 'adornments', 'states', 'styles']) {
      await expectVisible(`list-${id}`);
    }
    await screenshot(`list-${design}-demos`);
  });

  it('reports the pressed rows and ignores the disabled one', async () => {
    await expectText('list-last-pressed', 'none');
    await scrollAndTap('list-item-1');
    await expectText('list-last-pressed', 'item-1');
    await scrollAndTap('list-item-3');
    await expectText('list-last-pressed', 'item-3');
    await scrollAndTap('list-avatar-item-2');
    await expectText('list-last-pressed', 'avatar-2');
    await expectText('list-press-count', '3');
    await screenshot(`list-${design}-pressed`);

    await scrollAndTap('list-item-disabled');
    await expectText('list-last-pressed', 'avatar-2');
    await expectText('list-press-count', '3');
  });

  it('moves the selection', async () => {
    await expectText('list-selected', 'Inbox');
    await scrollAndTap('list-select-2');
    await expectText('list-selected', 'Sent');
    await scrollAndTap('list-select-1');
    await expectText('list-selected', 'Drafts');
    await screenshot(`list-${design}-selected`);
  });

  it('presses the adornment rows and toggles the switch', async () => {
    await scrollAndTap('list-chevron');
    await expectText('list-chevron-count', '1');

    await expectText('list-notifications-value', 'off');
    await scrollAndTap('list-switch');
    await expectText('list-notifications-value', 'on');
    await screenshot(`list-${design}-switch-on`);
    await scrollAndTap('list-switch');
    await expectText('list-notifications-value', 'off');

    await scrollAndTap('list-root-row');
    await expectText('list-root-count', '1');
  });

  it('reports the long press', async () => {
    await expectText('list-long-pressed', 'none');
    await expectVisible('list-item-long');
    await element(by.id('list-item-long')).longPress();
    await expectText('list-long-pressed', 'long');
    await screenshot(`list-${design}-long-press`);
  });
});
