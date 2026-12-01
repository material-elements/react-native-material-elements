import React from 'react';
import { Button, Chip, Fab, Link, Radio, SearchBar, Switch, Tabs } from '../src';
import { findPressablesWithoutRole, getPressables } from './helpers/a11y';
import { render } from './test-utils';

const noop = () => {};

const cases: Array<[string, React.ReactElement]> = [
  ['Button', <Button label="Save" onPress={noop} />],
  ['Chip', <Chip label="Tag" onPress={noop} />],
  ['Fab', <Fab icon={<></>} accessibilityLabel="Add" onPress={noop} />],
  ['Switch', <Switch onChange={noop} />],
  ['Radio', <Radio label="Option" onChange={noop} />],
  ['SearchBar', <SearchBar value="query" onChangeText={noop} />],
  [
    'Tabs',
    <Tabs
      value="a"
      onChange={noop}
      items={[
        { value: 'a', label: 'A' },
        { value: 'b', label: 'B' },
      ]}
    />,
  ],
];

describe('Accessibility contract for interactive components', () => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => jest.useRealTimers());

  it.each(cases)('%s exposes an accessibilityRole on every pressable', (_name, element) => {
    const { UNSAFE_root } = render(element);

    expect(getPressables(UNSAFE_root).length).toBeGreaterThan(0);
    expect(findPressablesWithoutRole(UNSAFE_root)).toEqual([]);
  });

  it('Link exposes the link role', () => {
    const { getByRole } = render(<Link onPress={noop}>Docs</Link>);

    expect(getByRole('link', { name: 'Docs' })).toBeTruthy();
  });
});
