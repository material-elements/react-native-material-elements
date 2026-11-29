import { forEachDesign, screenshot, scrollToTop } from '../helpers';
import { expectText, expectVisible, scrollAndTap } from '../scrollAnywhere';

const VARIANTS = ['fullWidth', 'middle', 'startSpacing', 'endSpacing'];
const ALIGNS = ['left', 'center', 'right'];
const COLORS = ['primary', 'secondary', 'success', 'error', 'info', 'warning', 'gray'];

forEachDesign('divider', 'Divider', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('renders the default, variant and labelled dividers', async () => {
    await expectVisible('divider-demo-default');
    for (const variant of VARIANTS) {
      await expectVisible(`divider-demo-variant-${variant}`);
    }
    await screenshot(`divider-${design}-variants`);

    for (const align of ALIGNS) {
      await expectVisible(`divider-demo-text-${align}`);
    }
    await expectVisible('divider-demo-gap');
    await screenshot(`divider-${design}-labels`);
  });

  it('renders the colored dividers and the vertical dividers', async () => {
    for (const color of COLORS) {
      await expectVisible(`divider-demo-color-${color}`);
    }
    await expectVisible('divider-demo-border-color');
    await screenshot(`divider-${design}-colors`);

    await expectVisible('divider-demo-vertical');
    await screenshot(`divider-${design}-vertical`);
  });

  it('changes the variant and the orientation of the controlled divider', async () => {
    await expectText('divider-variant', 'fullWidth');
    await expectText('divider-orientation', 'horizontal');

    await scrollAndTap('divider-next-variant');
    await expectText('divider-variant', 'middle');
    await expectVisible('divider-demo-controlled');
    await screenshot(`divider-${design}-controlled-middle`);

    await scrollAndTap('divider-next-variant');
    await expectText('divider-variant', 'startSpacing');
    await scrollAndTap('divider-toggle-orientation');
    await expectText('divider-orientation', 'vertical');
    await expectVisible('divider-demo-controlled');
    await screenshot(`divider-${design}-controlled-vertical`);

    await scrollAndTap('divider-toggle-orientation');
    await expectText('divider-orientation', 'horizontal');
  });
});
