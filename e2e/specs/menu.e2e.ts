import { by, element } from 'detox';
import { expectExists, expectNotExists, expectText, forEachDesign, scrollAndTap, screenshot } from '../helpers';

const ACTIONS = ['edit', 'duplicate', 'delete'];

forEachDesign('menu', 'Menu', design => {
  it('opens the basic menu and picks an action', async () => {
    await expectText('menu-basic-state', 'closed');
    await scrollAndTap('menu-basic-trigger');
    await expectExists('menu-basic-item-edit');
    await screenshot(`menu-${design}-basic-open`);
    await element(by.id('menu-basic-item-duplicate')).tap();
    await expectNotExists('menu-basic-item-duplicate');
    await expectText('menu-basic-action', 'Duplicate');
    await expectText('menu-basic-state', 'closed');
  });

  it('dismisses the menu from the backdrop', async () => {
    await scrollAndTap('menu-basic-trigger');
    await expectExists('menu-basic-item-edit');
    await element(by.id('menu-basic-backdrop')).tap({ x: 5, y: 5 });
    await expectNotExists('menu-basic-item-edit');
    await expectText('menu-basic-dismissed', '1');
    await expectText('menu-basic-action', 'Duplicate');
  });

  it('opens the menu anchored to the right edge', async () => {
    await scrollAndTap('menu-right-trigger');
    await expectExists('menu-right-item-delete');
    await screenshot(`menu-${design}-right-open`);
    await element(by.id('menu-right-item-delete')).tap();
    await expectText('menu-right-action', 'Delete');
  });

  it('opens the full width menu', async () => {
    await scrollAndTap('menu-full-width-trigger');
    await expectExists('menu-full-width-item-edit');
    await screenshot(`menu-${design}-full-width-open`);
    await element(by.id('menu-full-width-item-edit')).tap();
    await expectText('menu-full-width-action', 'Edit');
  });

  it('opens the custom menu and picks every action', async () => {
    for (const action of ACTIONS) {
      await scrollAndTap('menu-custom-trigger');
      await expectExists(`menu-custom-item-${action}`);
      if (action === 'edit') {
        await screenshot(`menu-${design}-custom-open`);
      }
      await element(by.id(`menu-custom-item-${action}`)).tap();
      await expectNotExists(`menu-custom-item-${action}`);
      await expectText('menu-custom-action', action[0].toUpperCase() + action.slice(1));
    }
  });
});
