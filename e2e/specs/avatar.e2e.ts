import { forEachDesign, screenshot, scrollToTop } from '../helpers';
import { expectText, expectVisible, scrollAndTap } from '../scrollAnywhere';

const VARIATIONS = ['square', 'rounded', 'rounded-sm', 'rounded-md', 'rounded-lg', 'rounded-xl'];

forEachDesign('avatar', 'Avatar', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('renders every size and variation', async () => {
    for (const size of [24, 40, 56, 80]) {
      await expectVisible(`avatar-size-${size}`);
    }
    await screenshot(`avatar-${design}-sizes`);

    for (const variation of VARIATIONS) {
      await expectVisible(`avatar-variation-${variation}`);
    }
    await screenshot(`avatar-${design}-variations`);
  });

  it('counts the presses of the pressable avatars', async () => {
    await expectText('avatar-last-pressed', 'none');
    await scrollAndTap('avatar-press-ocean');
    await expectText('avatar-last-pressed', 'ocean');
    await scrollAndTap('avatar-press-forest');
    await scrollAndTap('avatar-press-forest');
    await expectText('avatar-last-pressed', 'forest');
    await expectText('avatar-press-count', '3');
    await screenshot(`avatar-${design}-pressed`);
  });

  it('resizes the avatar', async () => {
    await expectText('avatar-size-value', '48');
    await scrollAndTap('avatar-resize');
    await expectText('avatar-size-value', '64');
    await expectVisible('avatar-resizable');
    await scrollAndTap('avatar-resize');
    await expectText('avatar-size-value', '96');
    await screenshot(`avatar-${design}-resized`);
  });

  it('renders the group and the custom styled avatars', async () => {
    for (const id of ['group-0', 'group-1', 'group-2', 'group-3', 'faded', 'placeholder']) {
      await expectVisible(`avatar-${id}`);
    }
    await screenshot(`avatar-${design}-group`);
  });
});
