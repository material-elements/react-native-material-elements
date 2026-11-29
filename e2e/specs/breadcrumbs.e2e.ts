import { by, element } from 'detox';
import { expectNotExists, expectText, forEachDesign, scrollAndTap, scrollTo, screenshot } from '../helpers';

forEachDesign('breadcrumbs', 'Breadcrumbs', design => {
  it('presses the links of the basic breadcrumbs', async () => {
    await expectText('breadcrumbs-basic-last', 'none');
    await scrollAndTap('breadcrumbs-basic-item-0');
    await expectText('breadcrumbs-basic-last', 'Home');
    await scrollAndTap('breadcrumbs-basic-item-1');
    await expectText('breadcrumbs-basic-last', 'Library');
    await expectText('breadcrumbs-basic-count', '2');
    await screenshot(`breadcrumbs-${design}-basic`);
  });

  it('does not press the current page', async () => {
    await scrollAndTap('breadcrumbs-basic-item-2');
    await expectText('breadcrumbs-basic-count', '2');
  });

  it('expands the collapsed items', async () => {
    await scrollTo('breadcrumbs-collapsed');
    await expectNotExists('breadcrumbs-collapsed-item-1');
    await screenshot(`breadcrumbs-${design}-collapsed`);
    await scrollAndTap('breadcrumbs-collapsed-collapsed');
    await expectText('breadcrumbs-collapsed-expanded', '1');
    await scrollAndTap('breadcrumbs-collapsed-item-2');
    await expectText('breadcrumbs-collapsed-last', 'Projects');
    await screenshot(`breadcrumbs-${design}-expanded`);
  });

  it('collapses the items again', async () => {
    await scrollAndTap('breadcrumbs-collapsed-reset');
    await expectNotExists('breadcrumbs-collapsed-item-2');
    await scrollAndTap('breadcrumbs-collapsed-item-4');
    await expectText('breadcrumbs-collapsed-last', 'Mobile');
  });

  it('presses the items with icons and a custom separator', async () => {
    await scrollAndTap('breadcrumbs-icons-item-0');
    await expectText('breadcrumbs-icons-last', 'Home');
    await scrollAndTap('breadcrumbs-icons-item-1');
    await expectText('breadcrumbs-icons-last', 'Settings');
    await screenshot(`breadcrumbs-${design}-icons`);
  });

  it('scrolls the long path to reach the first items', async () => {
    await scrollTo('breadcrumbs-long');
    await scrollAndTap('breadcrumbs-long-item-6');
    await expectText('breadcrumbs-long-last', 'Level six');
    await element(by.id('breadcrumbs-long')).swipe('right', 'fast', 0.9);
    await scrollAndTap('breadcrumbs-long-item-0');
    await expectText('breadcrumbs-long-last', 'Root');
    await expectText('breadcrumbs-long-count', '2');
    await screenshot(`breadcrumbs-${design}-long-start`);
  });

  it('shows the plain text items', async () => {
    await scrollTo('breadcrumbs-plain');
    await screenshot(`breadcrumbs-${design}-plain`);
  });
});
