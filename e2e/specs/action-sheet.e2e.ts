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

forEachDesign('action-sheet', 'ActionSheet', design => {
  const tapBackdrop = async (id: string) => {
    await element(by.id(id)).tap({ x: 5, y: 5 });
  };

  it('opens the sheet and presses an option', async () => {
    await press('action-sheet-open-basic');
    await expectExists('action-sheet-basic-option-2');
    await screenshot(`action-sheet-${design}-basic`);
    await tap('action-sheet-basic-option-2');
    await expectNotExists('action-sheet-basic-option-2');
    await expectReadout('action-sheet-last-action', 'Delete');
    await expectReadout('action-sheet-open-state', 'none');
    await expectReadout('action-sheet-closed', '1');
  });

  it('ignores a disabled option and closes with the backdrop', async () => {
    await press('action-sheet-open-basic');
    await expectExists('action-sheet-basic-option-1');
    await tap('action-sheet-basic-option-1');
    await expectExists('action-sheet-basic-option-1');
    await tapBackdrop('action-sheet-basic-backdrop');
    await expectNotExists('action-sheet-basic-option-1');
    await expectReadout('action-sheet-last-action', 'Delete');
    await expectReadout('action-sheet-closed', '2');
  });

  it('shows the options only variation', async () => {
    await press('action-sheet-open-plain');
    await expectExists('action-sheet-plain-option-0');
    await screenshot(`action-sheet-${design}-options-only`);
    await tap('action-sheet-plain-option-1');
    await expectNotExists('action-sheet-plain-option-1');
    await expectReadout('action-sheet-last-action', 'Choose from library');
  });

  it('closes with the cancel action', async () => {
    await press('action-sheet-open-cancel');
    await expectExists('action-sheet-cancel-cancel');
    await screenshot(`action-sheet-${design}-cancel`);
    await tap('action-sheet-cancel-cancel');
    await expectNotExists('action-sheet-cancel-cancel');
    await expectReadout('action-sheet-open-state', 'none');
  });

  it('shows options with icons', async () => {
    await press('action-sheet-open-icons');
    await expectExists('action-sheet-icons-option-0');
    await screenshot(`action-sheet-${design}-icons`);
    await tap('action-sheet-icons-option-0');
    await expectNotExists('action-sheet-icons-option-0');
    await expectReadout('action-sheet-last-action', 'Favorite');
  });

  it('keeps the sheet open after an option press', async () => {
    await press('action-sheet-open-sticky');
    await expectExists('action-sheet-sticky-option-0');
    await tap('action-sheet-sticky-option-0');
    await expectExists('action-sheet-sticky-option-0');
    await screenshot(`action-sheet-${design}-sticky`);
    await tap('action-sheet-sticky-cancel');
    await expectNotExists('action-sheet-sticky-option-0');
    await expectReadout('action-sheet-favorite', 'true');
  });

  it('does not close on a backdrop press when it is disabled', async () => {
    await press('action-sheet-open-locked');
    await expectExists('action-sheet-locked-option-0');
    await tapBackdrop('action-sheet-locked-backdrop');
    await expectExists('action-sheet-locked-option-0');
    await tap('action-sheet-locked-cancel');
    await expectNotExists('action-sheet-locked-option-0');
  });
});
