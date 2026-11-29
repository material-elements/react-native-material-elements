import { by, element, expect as detoxExpect } from 'detox';
import { forEachDesign, screenshot, scrollTo, scrollToTop } from '../helpers';
import { expectText, scrollAndTap } from '../scrollAnywhere';

const expectStepLabel = async (id: string, label: string) => {
  await scrollTo(id);
  await detoxExpect(element(by.id(id))).toHaveLabel(label);
};

forEachDesign('step-progress', 'StepProgress', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('starts on the first step', async () => {
    await expectText('step-progress-active', '0');
    await expectStepLabel('step-progress-basic-step-0', 'Account, step 1 of 4, current');
    await expectStepLabel('step-progress-basic-step-3', 'Done, step 4 of 4, pending');
    await screenshot(`step-progress-${design}-default`);
  });

  it('moves the active step with the buttons', async () => {
    await scrollAndTap('step-progress-next');
    await scrollAndTap('step-progress-next');
    await expectText('step-progress-active', '2');
    await expectStepLabel('step-progress-basic-step-0', 'Account, step 1 of 4, completed');
    await expectStepLabel('step-progress-basic-step-2', 'Review, step 3 of 4, current');
    await screenshot(`step-progress-${design}-next`);
    await scrollAndTap('step-progress-back');
    await expectText('step-progress-active', '1');
  });

  it('jumps to a pressed step', async () => {
    await scrollAndTap('step-progress-basic-step-3');
    await expectText('step-progress-active', '3');
    await expectText('step-progress-pressed', 'Done');
    await expectStepLabel('step-progress-basic-step-3', 'Done, step 4 of 4, current');
    await screenshot(`step-progress-${design}-last-step`);
  });

  it('changes the step of the vertical stepper', async () => {
    await scrollAndTap('step-progress-vertical-step-3');
    await expectText('step-progress-vertical-active', '3');
    await expectStepLabel('step-progress-vertical-step-0', 'Order placed, We received your order, step 1 of 4, completed');
    await screenshot(`step-progress-${design}-vertical`);
  });

  it('shows the completed, error and marked states', async () => {
    await expectStepLabel('step-progress-completed-step-3', 'Done, step 4 of 4, completed');
    await expectStepLabel('step-progress-error-step-1', 'Payment, Card declined, step 2 of 3, error');
    await expectStepLabel('step-progress-marked-step-2', 'Three, step 3 of 3, completed');
    await scrollTo('step-progress-colors');
    await screenshot(`step-progress-${design}-states`);
  });

  it('ignores the disabled step', async () => {
    await scrollAndTap('step-progress-disabled-step-1');
    await expectText('step-progress-disabled-pressed', 'none');
    await scrollAndTap('step-progress-disabled-step-2');
    await expectText('step-progress-disabled-pressed', 'Finish');
    await screenshot(`step-progress-${design}-disabled`);
  });

  it('resets the stepper', async () => {
    await scrollAndTap('step-progress-reset');
    await expectText('step-progress-active', '0');
    await expectText('step-progress-pressed', 'none');
  });
});
