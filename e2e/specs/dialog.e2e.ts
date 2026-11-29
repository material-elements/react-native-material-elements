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

forEachDesign('dialog', 'Dialog', design => {
  // The center of the backdrop is covered by the dialog, tap its corner.
  const tapBackdrop = async (id: string) => {
    await element(by.id(id)).tap({ x: 5, y: 5 });
  };

  it('opens the basic dialog and presses an action', async () => {
    await press('dialog-open-basic');
    await expectExists('dialog-basic-agree');
    await screenshot(`dialog-${design}-basic`);
    await tap('dialog-basic-agree');
    await expectNotExists('dialog-basic-agree');
    await expectReadout('dialog-last-action', 'basic-agree');
    await expectReadout('dialog-open-state', 'none');
  });

  it('cancels the basic dialog', async () => {
    await press('dialog-open-basic');
    await expectExists('dialog-basic-cancel');
    await tap('dialog-basic-cancel');
    await expectNotExists('dialog-basic-cancel');
    await expectReadout('dialog-last-action', 'basic-cancel');
  });

  it('closes the dialog with a backdrop press', async () => {
    await press('dialog-open-full');
    await expectExists('dialog-full-accept');
    await screenshot(`dialog-${design}-full-width`);
    await tapBackdrop('dialog-full-backdrop');
    await expectNotExists('dialog-full-accept');
    await expectReadout('dialog-last-action', 'backdrop');
    await expectReadout('dialog-dismissed', '1');
  });

  it('shows three actions', async () => {
    await press('dialog-open-actions');
    await expectExists('dialog-actions-delete');
    await screenshot(`dialog-${design}-three-actions`);
    await tap('dialog-actions-delete');
    await expectNotExists('dialog-actions-delete');
    await expectReadout('dialog-last-action', 'actions-delete');
  });

  it('shows long content', async () => {
    await press('dialog-open-long');
    await expectExists('dialog-long-close');
    await screenshot(`dialog-${design}-long`);
    await tap('dialog-long-close');
    await expectNotExists('dialog-long-close');
    await expectReadout('dialog-last-action', 'long-close');
  });

  it('only closes the locked dialog with its button', async () => {
    await press('dialog-open-locked');
    await expectExists('dialog-locked-ok');
    await tapBackdrop('dialog-locked-backdrop');
    await expectExists('dialog-locked-ok');
    await screenshot(`dialog-${design}-locked`);
    await tap('dialog-locked-ok');
    await expectNotExists('dialog-locked-ok');
    await expectReadout('dialog-last-action', 'locked-ok');
  });
});
