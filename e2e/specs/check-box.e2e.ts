import { forEachDesign, screenshot, scrollTo, scrollToTop } from '../helpers';
import { expectText, scrollAndTap } from '../scrollAnywhere';

forEachDesign('check-box', 'CheckBox', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('toggles the basic checkbox with the box and the label', async () => {
    await expectText('check-box-basic-value', 'unchecked');
    await scrollAndTap('check-box-basic');
    await expectText('check-box-basic-value', 'checked');
    await screenshot(`check-box-${design}-checked`);
    await scrollAndTap('check-box-basic-label');
    await expectText('check-box-basic-value', 'unchecked');
    await expectText('check-box-changes', '2');
  });

  it('toggles a variant, a size and the start label', async () => {
    await scrollAndTap('check-box-variant-primary');
    await expectText('check-box-variant-primary-value', 'unchecked');
    await scrollAndTap('check-box-size-small');
    await expectText('check-box-size-small-value', 'unchecked');
    await scrollAndTap('check-box-start-label');
    await expectText('check-box-start-label-value', 'checked');
    await scrollTo('check-box-custom-color');
    await screenshot(`check-box-${design}-variants`);
  });

  it('keeps the group in sync with the select all checkbox', async () => {
    await expectText('check-box-group-selected', 'Apples');
    await scrollAndTap('check-box-group-all');
    await expectText('check-box-group-selected', 'Apples,Bananas,Cherries');
    await expectText('check-box-group-all-value', 'true');
    await scrollAndTap('check-box-group-1');
    await expectText('check-box-group-selected', 'Apples,Cherries');
    await expectText('check-box-group-all-value', 'false');
    await screenshot(`check-box-${design}-group`);
  });

  it('ignores presses on disabled checkboxes', async () => {
    await scrollAndTap('check-box-disabled-checked');
    await scrollAndTap('check-box-disabled-unchecked');
    await expectText('check-box-disabled-presses', '0');
    await screenshot(`check-box-${design}-disabled`);
  });

  it('resets the values', async () => {
    await scrollAndTap('check-box-basic');
    await scrollAndTap('check-box-reset');
    await expectText('check-box-basic-value', 'unchecked');
    await expectText('check-box-changes', '0');
    await expectText('check-box-group-selected', 'Apples');
  });
});
