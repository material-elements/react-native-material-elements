import { by, element, expect as detoxExpect } from 'detox';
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

forEachDesign('bottom-sheet', 'BottomSheet', design => {
  const tapBackdrop = async (id: string) => {
    await element(by.id(id)).tap({ x: 5, y: 5 });
  };
  // Drags start at the top edge of the sheet, which stays on screen at every snap point.
  const dragSheet = async (id: string, direction: 'up' | 'down', speed: 'fast' | 'slow', distance: number) => {
    await element(by.id(id)).swipe(direction, speed, distance, 0.5, 0.02);
  };

  it('opens the basic sheet and closes it with its button', async () => {
    await press('bottom-sheet-open-basic');
    await expectExists('bottom-sheet-basic-apply');
    await screenshot(`bottom-sheet-${design}-basic`);
    await tap('bottom-sheet-basic-apply');
    await expectNotExists('bottom-sheet-basic-apply');
    await expectReadout('bottom-sheet-open-state', 'none');
    await expectReadout('bottom-sheet-closed', '1');
  });

  it('closes the basic sheet with a backdrop press', async () => {
    await press('bottom-sheet-open-basic');
    await expectExists('bottom-sheet-basic-apply');
    await tapBackdrop('bottom-sheet-basic-backdrop');
    await expectNotExists('bottom-sheet-basic-apply');
    await expectReadout('bottom-sheet-closed', '2');
  });

  it('closes the basic sheet by swiping it down', async () => {
    await press('bottom-sheet-open-basic');
    await expectExists('bottom-sheet-basic-wrapper');
    await dragSheet('bottom-sheet-basic-wrapper', 'down', 'fast', 0.8);
    await expectNotExists('bottom-sheet-basic-wrapper');
    await expectReadout('bottom-sheet-closed', '3');
  });

  it('moves the sheet up to the highest snap point', async () => {
    await press('bottom-sheet-open-snap');
    await expectExists('bottom-sheet-snap-handle');
    await screenshot(`bottom-sheet-${design}-snap-middle`);
    await dragSheet('bottom-sheet-snap-wrapper', 'up', 'fast', 0.4);
    await detoxExpect(element(by.id('bottom-sheet-snap-handle'))).toBeVisible();
    await screenshot(`bottom-sheet-${design}-snap-full`);
    await tapBackdrop('bottom-sheet-snap-backdrop');
    await expectNotExists('bottom-sheet-snap-wrapper');
    await expectReadout('bottom-sheet-snap-index', '2');
  });

  it('lowers the sheet again', async () => {
    await press('bottom-sheet-open-snap');
    await expectExists('bottom-sheet-snap-handle');
    await dragSheet('bottom-sheet-snap-wrapper', 'up', 'fast', 0.4);
    await dragSheet('bottom-sheet-snap-wrapper', 'down', 'slow', 0.28);
    await screenshot(`bottom-sheet-${design}-snap-lowered`);
    await tapBackdrop('bottom-sheet-snap-backdrop');
    await expectNotExists('bottom-sheet-snap-wrapper');
    await scrollToTop();
    await detoxExpect(element(by.id('bottom-sheet-snap-index'))).not.toHaveText('2');
  });

  it('shows scrollable content', async () => {
    await press('bottom-sheet-open-list');
    await expectExists('bottom-sheet-list-item-1');
    await screenshot(`bottom-sheet-${design}-list`);
    await element(by.id('bottom-sheet-list-scroll')).scroll(200, 'down');
    await screenshot(`bottom-sheet-${design}-list-scrolled`);
    await tapBackdrop('bottom-sheet-list-backdrop');
    await expectNotExists('bottom-sheet-list-item-1');
  });

  it('only closes the modal sheet with its button', async () => {
    await press('bottom-sheet-open-modal');
    await expectExists('bottom-sheet-modal-accept');
    await tapBackdrop('bottom-sheet-modal-backdrop');
    await expectExists('bottom-sheet-modal-accept');
    await dragSheet('bottom-sheet-modal-wrapper', 'down', 'fast', 0.8);
    await expectExists('bottom-sheet-modal-accept');
    await screenshot(`bottom-sheet-${design}-modal`);
    await tap('bottom-sheet-modal-accept');
    await expectNotExists('bottom-sheet-modal-accept');
    await expectReadout('bottom-sheet-accepted', '1');
  });

  it('shows the sheet without a handle and a title', async () => {
    await press('bottom-sheet-open-bare');
    await expectExists('bottom-sheet-bare-wrapper');
    await screenshot(`bottom-sheet-${design}-bare`);
    await tapBackdrop('bottom-sheet-bare-backdrop');
    await expectNotExists('bottom-sheet-bare-wrapper');
  });
});
