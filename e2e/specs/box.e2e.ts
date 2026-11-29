import { forEachDesign, screenshot, scrollToTop } from '../helpers';
import { expectText, expectTextEventually, expectVisible, scrollAndTap } from '../scrollAnywhere';

const MAX_WIDTHS: [string, string][] = [
  ['xs', '40%'],
  ['sm', '50%'],
  ['md', '70%'],
  ['lg', '80%'],
  ['xl', '90%'],
];

/** The width comes from a layout event, so it settles a moment after the press. */
const expectContainerWidth = (percent: string) => expectTextEventually('box-container-width', percent);

forEachDesign('box', 'Box', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('renders the box demos', async () => {
    for (const id of ['basic', 'rounded', 'circle', 'border', 'opacity', 'shadow', 'nested', 'animated']) {
      await expectVisible(`box-${id}`);
    }
    await screenshot(`box-${design}-demos`);
  });

  it('toggles the direction and the size of the layout demo', async () => {
    await expectText('box-direction', 'column');
    await expectText('box-size', '40');
    await expectVisible('box-layout');
    await screenshot(`box-${design}-column`);

    await scrollAndTap('box-toggle-direction');
    await expectText('box-direction', 'row');
    await scrollAndTap('box-next-size');
    await expectText('box-size', '56');
    await expectVisible('box-layout-c');
    await screenshot(`box-${design}-row`);

    await scrollAndTap('box-next-size');
    await expectText('box-size', '72');
    await scrollAndTap('box-toggle-direction');
    await expectText('box-direction', 'column');
    await scrollAndTap('box-next-size');
    await expectText('box-size', '40');
  });

  it('limits the width of the container and toggles the gutters', async () => {
    await expectText('box-container-max-width', 'none');
    await expectContainerWidth('100%');
    await expectVisible('box-container');
    await screenshot(`box-${design}-container-full`);

    for (const [maxWidth, percent] of MAX_WIDTHS) {
      await scrollAndTap('box-container-next-width');
      await expectText('box-container-max-width', maxWidth);
      await expectContainerWidth(percent);
      await screenshot(`box-${design}-container-${maxWidth}`);
    }

    await scrollAndTap('box-container-next-width');
    await expectText('box-container-max-width', 'none');
    await expectContainerWidth('100%');

    await expectText('box-container-gutters', 'on');
    await scrollAndTap('box-container-toggle-gutters');
    await expectText('box-container-gutters', 'off');
    await screenshot(`box-${design}-container-no-gutters`);
    await scrollAndTap('box-container-toggle-gutters');
    await expectText('box-container-gutters', 'on');
  });
});
