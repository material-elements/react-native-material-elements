import { by, element } from 'detox';
import { expectExists, expectNotExists, expectText, forEachDesign, scrollTo, scrollToTop, screenshot, tap } from '../helpers';

// The readouts are at the top of the screen and the demos below it: always start from the top.
const press = async (id: string) => {
  await scrollToTop();
  await scrollTo(id);
  await tap(id);
};
const expectReadout = async (id: string, text: string) => {
  await scrollToTop();
  await expectText(id, text);
};

forEachDesign('drawer', 'Drawer', design => {
  it('opens the left drawer and presses an item', async () => {
    await press('drawer-open-left');
    await expectExists('drawer-left-item-inbox');
    await screenshot(`drawer-${design}-left`);
    await tap('drawer-left-item-sent');
    await expectNotExists('drawer-left-item-sent');
    await expectReadout('drawer-last-item', 'left:Sent');
    await expectReadout('drawer-open-state', 'none');
  });

  it('closes the left drawer with its button', async () => {
    await press('drawer-open-left');
    await expectExists('drawer-left-close');
    await tap('drawer-left-close');
    await expectNotExists('drawer-left-close');
    await expectReadout('drawer-open-state', 'none');
  });

  it('closes the left drawer by swiping it to the left', async () => {
    await press('drawer-open-left');
    await expectExists('drawer-left-wrapper');
    await element(by.id('drawer-left-wrapper')).swipe('left', 'fast', 0.7);
    await expectNotExists('drawer-left-wrapper');
    await expectReadout('drawer-closed', '1');
  });

  it('opens the right drawer and closes it with a backdrop press', async () => {
    await press('drawer-open-right');
    await expectExists('drawer-right-item-drafts');
    await screenshot(`drawer-${design}-right`);
    await element(by.id('drawer-right-backdrop')).tap({ x: 5, y: 5 });
    await expectNotExists('drawer-right-item-drafts');
    await expectReadout('drawer-closed', '2');
  });

  it('presses an item of the right drawer', async () => {
    await press('drawer-open-right');
    await expectExists('drawer-right-item-drafts');
    await tap('drawer-right-item-drafts');
    await expectNotExists('drawer-right-item-drafts');
    await expectReadout('drawer-last-item', 'right:Drafts');
  });

  it('shows the wide drawer', async () => {
    await press('drawer-open-wide');
    await expectExists('drawer-wide-close');
    await screenshot(`drawer-${design}-wide`);
    await tap('drawer-wide-close');
    await expectNotExists('drawer-wide-close');
  });

  it('only closes the locked drawer with its button', async () => {
    await press('drawer-open-locked');
    await expectExists('drawer-locked-done');
    await element(by.id('drawer-locked-backdrop')).tap({ x: 5, y: 5 });
    await expectExists('drawer-locked-done');
    await element(by.id('drawer-locked-wrapper')).swipe('right', 'fast', 0.7);
    await expectExists('drawer-locked-done');
    await screenshot(`drawer-${design}-locked`);
    await tap('drawer-locked-done');
    await expectNotExists('drawer-locked-done');
  });

  it('toggles the persistent drawer', async () => {
    await scrollToTop();
    await scrollTo('drawer-persistent');
    await screenshot(`drawer-${design}-persistent`);
    await press('drawer-sidebar-toggle');
    await expectNotExists('drawer-persistent');
    await expectReadout('drawer-sidebar-open', 'false');
    await scrollTo('drawer-persistent-layout');
    await screenshot(`drawer-${design}-persistent-hidden`);
    await press('drawer-sidebar-toggle');
    await expectExists('drawer-persistent');
    await expectReadout('drawer-sidebar-open', 'true');
  });
});
