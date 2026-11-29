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

forEachDesign('snackbar', 'Snackbar', design => {
  // The snackbar covers part of the screen while it is visible, so wait until it is gone before the next interaction.
  const showAndWaitForHide = async (buttonId: string, name: string, shot: string) => {
    await press(buttonId);
    await expectExists('snackbar');
    await screenshot(`snackbar-${design}-${shot}`);
    await expectNotExists('snackbar');
    await expectReadout('snackbar-last-shown', name);
  };

  it('shows the types and hides them automatically', async () => {
    await showAndWaitForHide('snackbar-show-info', 'info', 'info');
    await showAndWaitForHide('snackbar-show-success', 'success', 'success');
    await showAndWaitForHide('snackbar-show-warning', 'warning', 'warning');
    await showAndWaitForHide('snackbar-show-error', 'error', 'error');
    await expectReadout('snackbar-shown', '4');
  });

  it('shows a snackbar without an icon, a long and a truncated message', async () => {
    await showAndWaitForHide('snackbar-show-no-adornment', 'no-adornment', 'no-icon');
    await showAndWaitForHide('snackbar-show-long', 'long', 'long');
    await showAndWaitForHide('snackbar-show-truncated', 'truncated', 'truncated');
  });

  it('presses the action which hides the snackbar', async () => {
    await press('snackbar-show-action');
    await expectExists('snackbar-action');
    await screenshot(`snackbar-${design}-action`);
    await tap('snackbar-action');
    await expectNotExists('snackbar');
    await expectReadout('snackbar-last-action', 'undo');
    await expectReadout('snackbar-action-count', '1');
  });

  it('shows the default action label', async () => {
    await press('snackbar-show-default-action');
    await expectExists('snackbar-action');
    await screenshot(`snackbar-${design}-default-action`);
    await tap('snackbar-action');
    await expectNotExists('snackbar');
    await expectReadout('snackbar-last-action', 'default');
  });

  it('keeps a persistent snackbar until it is hidden', async () => {
    await press('snackbar-show-persistent');
    await expectExists('snackbar');
    await expectReadout('snackbar-last-shown', 'persistent');
    await screenshot(`snackbar-${design}-persistent`);
    await press('snackbar-hide');
    await expectNotExists('snackbar');
  });

  it('shows the snackbar at the top', async () => {
    await press('snackbar-position-top');
    await expectReadout('snackbar-position', 'top');
    await showAndWaitForHide('snackbar-show-info', 'info', 'top');
    await press('snackbar-position-bottom');
    await expectReadout('snackbar-position', 'bottom');
  });
});
