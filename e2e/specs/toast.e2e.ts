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

forEachDesign('toast', 'Toast', design => {
  // The toast covers part of the screen while it is visible, so wait until it is gone before the next interaction.
  const showAndHide = async (buttonId: string, name: string, shot: string) => {
    await press(buttonId);
    await expectExists('toast');
    await screenshot(`toast-${design}-${shot}`);
    await expectNotExists('toast');
    await expectReadout('toast-last-shown', name);
    await expectReadout('toast-last-hidden', name);
  };

  it('shows the toast types and hides them after the duration', async () => {
    await showAndHide('toast-show-info', 'info', 'info');
    await showAndHide('toast-show-success', 'success', 'success');
    await showAndHide('toast-show-warning', 'warning', 'warning');
    await showAndHide('toast-show-error', 'error', 'error');
    await expectReadout('toast-shown', '4');
    await expectReadout('toast-hidden', '4');
  });

  it('shows a toast with a title and with a long message', async () => {
    await press('toast-show-title');
    await expectExists('toast-title');
    await screenshot(`toast-${design}-title`);
    await expectNotExists('toast');
    await showAndHide('toast-show-long', 'long', 'long');
  });

  it('shows the toast at the top and at the bottom', async () => {
    await showAndHide('toast-show-top', 'top', 'top');
    await showAndHide('toast-show-bottom', 'bottom', 'bottom');
  });

  it('shows toasts without an icon and with a custom icon', async () => {
    await press('toast-show-no-icon');
    await expectExists('toast-message');
    await screenshot(`toast-${design}-no-icon`);
    await expectNotExists('toast');
    await showAndHide('toast-show-custom-icon', 'custom-icon', 'custom-icon');
  });

  it('keeps the persistent toast until it is hidden', async () => {
    await press('toast-show-persistent');
    await expectExists('toast');
    await expectReadout('toast-last-shown', 'persistent');
    await screenshot(`toast-${design}-persistent`);
    await press('toast-hide');
    await expectNotExists('toast');
    await expectReadout('toast-last-hidden', 'persistent');
  });
});
