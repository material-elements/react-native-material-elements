import { by, element, expect as detoxExpect } from 'detox';
import { expectExists, expectNotExists, expectText, forEachDesign, replaceText, scrollAndTap, screenshot } from '../helpers';

// Elements behind the open list are covered by the modal, so their text is read without the visibility check of `expectText`
const readText = async (id: string, text: string) => {
  await detoxExpect(element(by.id(id))).toHaveText(text);
};

const pickItem = async (id: string, index: number) => {
  await element(by.id(`drop-down-${id}-item`))
    .atIndex(index)
    .tap();
};

// Tapping next to the list hits the backdrop of the modal, which closes the list
const dismissList = async (id: string) => {
  await element(by.id(`drop-down-${id}-list`)).tap({ x: -10, y: -10 });
  await expectNotExists(`drop-down-${id}-list`);
};

forEachDesign('drop-down', 'DropDown', design => {
  it('selects an item of the basic dropdown', async () => {
    await expectText('drop-down-basic-selected', 'none');
    await scrollAndTap('drop-down-basic');
    await expectExists('drop-down-basic-list');
    await screenshot(`drop-down-${design}-basic-open`);
    await pickItem('basic', 2);
    await expectNotExists('drop-down-basic-list');
    await expectText('drop-down-basic-selected', 'Cherry');
    await expectText('drop-down-basic-opened', '1');
    await screenshot(`drop-down-${design}-basic-selected`);
  });

  it('reopens the list and changes the selection', async () => {
    await scrollAndTap('drop-down-basic');
    await expectExists('drop-down-basic-list');
    await pickItem('basic', 0);
    await expectText('drop-down-basic-selected', 'Apple');
  });

  it('selects an item of the filled dropdown with adornments', async () => {
    await scrollAndTap('drop-down-filled');
    await expectExists('drop-down-filled-list');
    await screenshot(`drop-down-${design}-filled-open`);
    await pickItem('filled', 1);
    await expectText('drop-down-filled-selected', 'Banana');
    await screenshot(`drop-down-${design}-filled-selected`);
  });

  it('selects an item of the icon dropdown', async () => {
    await scrollAndTap('drop-down-icon');
    await expectExists('drop-down-icon-list');
    await pickItem('icon', 3);
    await expectText('drop-down-icon-selected', 'Date');
    await screenshot(`drop-down-${design}-icon-selected`);
  });

  it('selects several items and filters them with the search field', async () => {
    await scrollAndTap('drop-down-multi');
    await expectExists('drop-down-multi-list');
    await screenshot(`drop-down-${design}-multi-open`);
    await pickItem('multi', 0);
    await pickItem('multi', 1);
    await readText('drop-down-multi-selected', 'Apple,Banana');
    await readText('drop-down-multi-count', '2');
    await replaceText('drop-down-multi-search', 'fig');
    await pickItem('multi', 0);
    await readText('drop-down-multi-selected', 'Apple,Banana,Fig');
    await screenshot(`drop-down-${design}-multi-filtered`);
    await pickItem('multi', 0);
    await readText('drop-down-multi-selected', 'Apple,Banana');
    await dismissList('multi');
    await expectText('drop-down-multi-count', '2');
  });

  it('owns the controlled selection', async () => {
    await expectText('drop-down-controlled-selected', 'Banana');
    await scrollAndTap('drop-down-controlled-cherry');
    await expectText('drop-down-controlled-selected', 'Cherry');
    await scrollAndTap('drop-down-controlled');
    await expectExists('drop-down-controlled-list');
    await pickItem('controlled', 3);
    await expectText('drop-down-controlled-selected', 'Date');
    await scrollAndTap('drop-down-controlled-clear');
    await expectText('drop-down-controlled-selected', 'none');
    await screenshot(`drop-down-${design}-controlled`);
  });
});
