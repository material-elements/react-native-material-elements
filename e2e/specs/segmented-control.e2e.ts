import { expectText, forEachDesign, scrollAndTap, screenshot } from '../helpers';

forEachDesign('segmented-control', 'SegmentedControl', design => {
  it('selects the segments of the basic control', async () => {
    await expectText('segmented-control-basic-index', '0');
    await scrollAndTap('segmented-control-basic-2');
    await expectText('segmented-control-basic-index', '2');
    await expectText('segmented-control-basic-title', 'Month');
    await scrollAndTap('segmented-control-basic-1');
    await expectText('segmented-control-basic-title', 'Week');
    await screenshot(`segmented-control-${design}-basic-week`);
    await scrollAndTap('segmented-control-basic-0');
    await expectText('segmented-control-basic-index', '0');
  });

  it('starts from the preselected segment', async () => {
    await expectText('segmented-control-preselected-title', 'Month');
    await scrollAndTap('segmented-control-preselected-0');
    await expectText('segmented-control-preselected-title', 'Day');
    await screenshot(`segmented-control-${design}-preselected`);
  });

  it('selects the segments of the two and four segment controls', async () => {
    await scrollAndTap('segmented-control-two-1');
    await expectText('segmented-control-two-title', 'Off');
    await scrollAndTap('segmented-control-many-3');
    await expectText('segmented-control-many-title', 'Spam');
    await scrollAndTap('segmented-control-many-0');
    await expectText('segmented-control-many-title', 'Inbox');
    await screenshot(`segmented-control-${design}-many`);
  });

  it('selects the segments with icons', async () => {
    await scrollAndTap('segmented-control-icons-1');
    await expectText('segmented-control-icons-title', 'Grid');
    await scrollAndTap('segmented-control-icons-2');
    await expectText('segmented-control-icons-title', 'Map');
    await screenshot(`segmented-control-${design}-icons`);
  });

  it('selects number segments, long titles and custom text', async () => {
    await scrollAndTap('segmented-control-numbers-4');
    await expectText('segmented-control-numbers-title', '5');
    await scrollAndTap('segmented-control-long-2');
    await expectText('segmented-control-long-title', 'Another long title here');
    await scrollAndTap('segmented-control-custom-1');
    await expectText('segmented-control-custom-index', '1');
    await screenshot(`segmented-control-${design}-custom`);
  });
});
