import { by, device, element } from 'detox';
import { expectText, forEachDesign, scrollTo, scrollToTop, screenshot, tap } from '../helpers';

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

// The alert is a system dialog on iOS (matched by label) and an Android dialog (matched by text).
const tapAlertButton = async (label: string) => {
  const matcher = device.getPlatform() === 'ios' ? by.label(label) : by.text(label);
  await element(matcher).atIndex(0).tap();
};

forEachDesign('app-alert', 'AppAlert', design => {
  it('confirms the default alert', async () => {
    await press('app-alert-default');
    await screenshot(`app-alert-${design}-default`);
    await tapAlertButton('OK');
    await expectReadout('app-alert-result', 'confirm');
  });

  it('cancels the default alert', async () => {
    await press('app-alert-default');
    await tapAlertButton('Cancel');
    await expectReadout('app-alert-result', 'cancel');
  });

  it('uses custom button labels', async () => {
    await press('app-alert-labels');
    await screenshot(`app-alert-${design}-labels`);
    await tapAlertButton('Stay');
    await expectReadout('app-alert-result', 'stay');
    await press('app-alert-labels');
    await tapAlertButton('Log out');
    await expectReadout('app-alert-result', 'logout');
  });

  it('shows a single button alert', async () => {
    await press('app-alert-single');
    await screenshot(`app-alert-${design}-single`);
    await tapAlertButton('Got it');
    await expectReadout('app-alert-result', 'got-it');
  });

  it('shows three custom buttons', async () => {
    await press('app-alert-custom');
    await screenshot(`app-alert-${design}-three-buttons`);
    await tapAlertButton('Discard');
    await expectReadout('app-alert-result', 'discard');
    await press('app-alert-custom');
    await tapAlertButton('Save');
    await expectReadout('app-alert-result', 'save');
  });

  it('shows a long message', async () => {
    await press('app-alert-long');
    await screenshot(`app-alert-${design}-long`);
    await tapAlertButton('Decline');
    await expectReadout('app-alert-result', 'decline');
  });
});
