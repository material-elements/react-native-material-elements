import { expectText, forEachDesign, scrollAndTap, screenshot } from '../helpers';

forEachDesign('quantity-stepper', 'QuantityStepper', design => {
  it('increments and decrements the basic stepper', async () => {
    await expectText('quantity-stepper-basic-value', '1');
    await scrollAndTap('quantity-stepper-basic-inc');
    await scrollAndTap('quantity-stepper-basic-inc');
    await expectText('quantity-stepper-basic-value', '3');
    await scrollAndTap('quantity-stepper-basic-dec');
    await expectText('quantity-stepper-basic-value', '2');
    await expectText('quantity-stepper-basic-changes', '3');
    await screenshot(`quantity-stepper-${design}-basic`);
  });

  it('stops at the limits', async () => {
    await expectText('quantity-stepper-limits-value', '4');
    await scrollAndTap('quantity-stepper-limits-inc');
    await expectText('quantity-stepper-limits-value', '5');
    await scrollAndTap('quantity-stepper-limits-inc');
    await expectText('quantity-stepper-limits-value', '5');
    await expectText('quantity-stepper-limits-changes', '1');
    await screenshot(`quantity-stepper-${design}-limits-max`);
    for (let step = 0; step < 4; step++) {
      await scrollAndTap('quantity-stepper-limits-dec');
    }
    await scrollAndTap('quantity-stepper-limits-dec');
    await expectText('quantity-stepper-limits-value', '1');
  });

  it('works with square buttons and custom icons', async () => {
    await scrollAndTap('quantity-stepper-square-inc');
    await expectText('quantity-stepper-square-value', '2');
    await scrollAndTap('quantity-stepper-square-dec');
    await scrollAndTap('quantity-stepper-square-dec');
    await expectText('quantity-stepper-square-value', '0');
    await screenshot(`quantity-stepper-${design}-square`);
  });

  it('goes below zero without limits', async () => {
    await scrollAndTap('quantity-stepper-infinite-dec');
    await scrollAndTap('quantity-stepper-infinite-dec');
    await expectText('quantity-stepper-infinite-value', '-2');
    await scrollAndTap('quantity-stepper-infinite-inc');
    await expectText('quantity-stepper-infinite-value', '-1');
    await screenshot(`quantity-stepper-${design}-infinite`);
  });

  it('ignores the disabled buttons', async () => {
    await scrollAndTap('quantity-stepper-disabled-inc-inc');
    await expectText('quantity-stepper-disabled-inc-value', '1');
    await scrollAndTap('quantity-stepper-disabled-inc-dec');
    await expectText('quantity-stepper-disabled-inc-value', '0');
    await scrollAndTap('quantity-stepper-disabled-dec-dec');
    await expectText('quantity-stepper-disabled-dec-value', '1');
    await scrollAndTap('quantity-stepper-disabled-dec-inc');
    await expectText('quantity-stepper-disabled-dec-value', '2');
    await screenshot(`quantity-stepper-${design}-disabled`);
  });

  it('shows the bigger label', async () => {
    await scrollAndTap('quantity-stepper-label-inc');
    await expectText('quantity-stepper-label-value', '2');
    await screenshot(`quantity-stepper-${design}-label`);
  });
});
