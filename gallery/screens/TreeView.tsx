import React from 'react';
import { StyleSheet } from 'react-native';
import { Button, Text, TreeView, TreeViewNode } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const Emoji = ({ char }: { char: string }) => <Text style={styles.emoji}>{char}</Text>;

const nodes: TreeViewNode[] = [
  {
    id: 'documents',
    label: 'Documents',
    icon: ({ expanded }) => <Emoji char={expanded ? '📂' : '📁'} />,
    children: [
      { id: 'resume', label: 'Resume.pdf', icon: <Emoji char="📄" /> },
      { id: 'invoices', label: 'Invoices', icon: <Emoji char="📁" />, children: [{ id: 'march', label: 'March.pdf' }] },
      { id: 'draft', label: 'Draft.docx', disabled: true },
    ],
  },
  {
    id: 'pictures',
    label: 'Pictures',
    icon: <Emoji char="🖼️" />,
    children: [
      { id: 'beach', label: 'Beach.jpg' },
      { id: 'forest', label: 'Forest.jpg' },
    ],
  },
  { id: 'notes', label: 'Notes.txt', icon: <Emoji char="📝" /> },
  { id: 'archive', label: 'Archive', disabled: true, children: [{ id: 'old', label: 'Old.zip' }] },
];

const allExpandable = ['documents', 'invoices', 'pictures'];

const TreeViewScreen = () => {
  const [lastToggle, setLastToggle] = React.useState('none');
  const [single, setSingle] = React.useState<string[]>([]);
  const [multiple, setMultiple] = React.useState<string[]>([]);
  const [expanded, setExpanded] = React.useState<string[]>(['pictures']);

  return (
    <GalleryScreen id="tree-view" title="TreeView">
      <Section title="Expand and collapse" description="uncontrolled, pressing a row toggles it">
        <TreeView
          testID="tree-view-basic"
          nodes={nodes}
          defaultExpandedIds={['documents']}
          onToggle={(node, isExpanded) => setLastToggle(`${node.id}:${isExpanded ? 'expanded' : 'collapsed'}`)}
        />
        <Readout label="Last toggle" value={lastToggle} testID="tree-view-last-toggle" />
      </Section>

      <Section title="Single selection" description="selectionMode single, the chevron toggles and the row selects">
        <TreeView
          testID="tree-view-single"
          nodes={nodes}
          selectionMode="single"
          defaultExpandedIds={['pictures']}
          onSelectionChange={ids => setSingle(ids)}
        />
        <Readout label="Selected" value={single.join(',') || 'none'} testID="tree-view-single-selected" />
      </Section>

      <Section title="Multiple selection" description="selectionMode multiple">
        <TreeView
          testID="tree-view-multiple"
          nodes={nodes}
          selectionMode="multiple"
          defaultExpandedIds={['pictures']}
          onSelectionChange={ids => setMultiple(ids)}
        />
        <Readout label="Selected" value={multiple.join(',') || 'none'} testID="tree-view-multiple-selected" />
      </Section>

      <Section title="Controlled" description="expandedIds with onToggle">
        <Button testID="tree-view-expand-all" label="Expand all" onPress={() => setExpanded(allExpandable)} />
        <Button testID="tree-view-collapse-all" label="Collapse all" variation="outlined" onPress={() => setExpanded([])} />
        <TreeView
          testID="tree-view-controlled"
          nodes={nodes}
          expandedIds={expanded}
          onToggle={(_node, _isExpanded, ids) => setExpanded(ids)}
        />
        <Readout label="Expanded" value={expanded.join(',') || 'none'} testID="tree-view-expanded" />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  emoji: { fontSize: 18 },
});

export default TreeViewScreen;
