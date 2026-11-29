import { by, element } from 'detox';
import { expectText, forEachDesign, scrollAndTap, scrollTo, screenshot } from '../helpers';

forEachDesign('tabs', 'Tabs', design => {
  it('selects a tab and shows its content', async () => {
    await expectText('tabs-basic-index', '0');
    await expectText('tabs-basic-content', 'Content of Photos');
    await scrollAndTap('tabs-basic-tab-2');
    await expectText('tabs-basic-index', '2');
    await expectText('tabs-basic-content', 'Content of Shared');
    await scrollAndTap('tabs-basic-tab-1');
    await expectText('tabs-basic-value', '1');
    await expectText('tabs-basic-changes', '2');
    await screenshot(`tabs-${design}-basic`);
  });

  it('does not report the tab that is already selected', async () => {
    await scrollAndTap('tabs-basic-tab-1');
    await expectText('tabs-basic-changes', '2');
  });

  it('keeps the selection of the uncontrolled tabs', async () => {
    await expectText('tabs-uncontrolled-index', '1');
    await scrollAndTap('tabs-uncontrolled-tab-0');
    await expectText('tabs-uncontrolled-index', '0');
    await scrollAndTap('tabs-uncontrolled-tab-2');
    await expectText('tabs-uncontrolled-index', '2');
    await screenshot(`tabs-${design}-uncontrolled`);
  });

  it('scrolls the scrollable tabs and selects a tab that was off screen', async () => {
    await scrollTo('tabs-scrollable');
    await scrollAndTap('tabs-scrollable-tab-1');
    await expectText('tabs-scrollable-index', '1');
    await element(by.id('tabs-scrollable')).swipe('left', 'fast', 0.9);
    await scrollAndTap('tabs-scrollable-tab-7');
    await expectText('tabs-scrollable-index', '7');
    await screenshot(`tabs-${design}-scrollable-end`);
  });

  it('selects the tabs with icons and badges, the disabled tab is ignored', async () => {
    await expectText('tabs-icons-value', 'inbox');
    await scrollAndTap('tabs-icons-tab-1');
    await expectText('tabs-icons-value', 'sent');
    await scrollAndTap('tabs-icons-tab-2');
    await expectText('tabs-icons-value', 'spam');
    await scrollAndTap('tabs-icons-tab-3');
    await expectText('tabs-icons-value', 'spam');
    await expectText('tabs-icons-changes', '2');
    await screenshot(`tabs-${design}-icons`);
  });

  it('selects the tabs with start icons', async () => {
    await scrollAndTap('tabs-start-icons-tab-1');
    await expectText('tabs-start-icons-value', 'sent');
    await screenshot(`tabs-${design}-start-icons`);
  });

  it('selects the custom and indicator free tabs', async () => {
    await scrollAndTap('tabs-custom-tab-2');
    await expectText('tabs-custom-index', '2');
    await scrollAndTap('tabs-no-indicator-tab-1');
    await expectText('tabs-no-indicator-index', '1');
    await screenshot(`tabs-${design}-custom`);
  });

  it('ignores presses on disabled tabs', async () => {
    await scrollAndTap('tabs-disabled-tab-1');
    await expectText('tabs-disabled-index', '0');
    await expectText('tabs-disabled-changes', '0');
    await screenshot(`tabs-${design}-disabled`);
  });
});
