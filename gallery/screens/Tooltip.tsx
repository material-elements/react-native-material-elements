import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Popover, Text, Tooltip } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const PLACEMENTS = ['top', 'bottom', 'left', 'right'] as const;

const Trigger = ({ children }: { children: string }) => <Text style={styles.trigger}>{children}</Text>;

const TooltipScreen = () => {
  const [tooltipEvent, setTooltipEvent] = React.useState('none');
  const [popoverEvent, setPopoverEvent] = React.useState('none');
  const [tooltipOpen, setTooltipOpen] = React.useState(false);
  const [popoverOpen, setPopoverOpen] = React.useState(false);
  const [actionCount, setActionCount] = React.useState(0);

  const track = (name: string, set: (value: string) => void) => (open: boolean) => set(`${name}:${open ? 'open' : 'close'}`);

  return (
    <GalleryScreen id="tooltip" title="Tooltip and Popover">
      <Section title="State">
        <Readout label="Last tooltip event" value={tooltipEvent} testID="tooltip-last-event" />
        <Readout label="Last popover event" value={popoverEvent} testID="popover-last-event" />
        <Readout label="Controlled tooltip open" value={tooltipOpen} testID="tooltip-controlled-open" />
        <Readout label="Controlled popover open" value={popoverOpen} testID="popover-controlled-open" />
        <Readout label="Popover action presses" value={actionCount} testID="popover-action-count" />
      </Section>

      <Section title="Tooltip placements" description="Opened with a press, closed with a press outside.">
        <View style={styles.row}>
          {PLACEMENTS.map(placement => (
            <Tooltip
              key={placement}
              trigger="press"
              placement={placement}
              title={`Tooltip ${placement}`}
              testID={`tooltip-${placement}`}
              contentTestID={`tooltip-${placement}-content`}
              backdropTestID={`tooltip-${placement}-backdrop`}
              onOpenChange={track(placement, setTooltipEvent)}>
              <Trigger>{placement}</Trigger>
            </Tooltip>
          ))}
        </View>
      </Section>

      <Section title="Long press" description="The default trigger of the Tooltip.">
        <Tooltip
          title="Add to favorites"
          testID="tooltip-longpress"
          contentTestID="tooltip-longpress-content"
          backdropTestID="tooltip-longpress-backdrop"
          onOpenChange={track('longpress', setTooltipEvent)}>
          <Trigger>Long press me</Trigger>
        </Tooltip>
      </Section>

      <Section title="Arrow and delays">
        <Tooltip
          trigger="press"
          arrow
          placement="bottom"
          enterDelay={150}
          leaveDelay={100}
          title="Share this item with your friends"
          testID="tooltip-arrow"
          contentTestID="tooltip-arrow-content"
          backdropTestID="tooltip-arrow-backdrop"
          onOpenChange={track('arrow', setTooltipEvent)}>
          <Trigger>Arrow, delayed</Trigger>
        </Tooltip>
      </Section>

      <Section title="Disabled">
        <Tooltip
          disabled
          trigger="press"
          title="You will never see me"
          testID="tooltip-disabled"
          contentTestID="tooltip-disabled-content"
          onOpenChange={track('disabled', setTooltipEvent)}>
          <Trigger>Disabled</Trigger>
        </Tooltip>
      </Section>

      <Section title="Controlled tooltip" description="The Button opens it, a press outside closes it.">
        <Tooltip
          trigger="controlled"
          open={tooltipOpen}
          onOpenChange={setTooltipOpen}
          placement="bottom"
          title="Controlled tooltip"
          testID="tooltip-controlled"
          contentTestID="tooltip-controlled-content"
          backdropTestID="tooltip-controlled-backdrop">
          <Button
            testID="tooltip-controlled-toggle"
            variation="outlined"
            label="Toggle"
            onPress={() => setTooltipOpen(open => !open)}
          />
        </Tooltip>
      </Section>

      <Section title="Popover" description="Opened with a press, shows a title and content.">
        <View style={styles.row}>
          <Popover
            title="Filters"
            content="Choose how the list is sorted."
            placement="bottom"
            testID="popover-basic"
            contentTestID="popover-basic-content"
            backdropTestID="popover-basic-backdrop"
            onOpenChange={track('basic', setPopoverEvent)}>
            <Trigger>Basic</Trigger>
          </Popover>
          <Popover
            title="Arrow"
            content="A popover with an arrow on top of its trigger."
            placement="top"
            arrow
            testID="popover-arrow"
            contentTestID="popover-arrow-content"
            backdropTestID="popover-arrow-backdrop"
            onOpenChange={track('arrow', setPopoverEvent)}>
            <Trigger>Arrow</Trigger>
          </Popover>
          <Popover
            content="Content only, shown to the right."
            placement="right"
            testID="popover-right"
            contentTestID="popover-right-content"
            backdropTestID="popover-right-backdrop"
            onOpenChange={track('right', setPopoverEvent)}>
            <Trigger>Right</Trigger>
          </Popover>
        </View>
      </Section>

      <Section title="Interactive popover" description="The content has a button, the popover is controlled.">
        <Popover
          trigger="controlled"
          open={popoverOpen}
          onOpenChange={setPopoverOpen}
          placement="bottom"
          testID="popover-rich"
          contentTestID="popover-rich-content"
          backdropTestID="popover-rich-backdrop"
          content={
            <View style={styles.rich}>
              <Text>Delete this item?</Text>
              <Button
                testID="popover-rich-action"
                variation="text"
                label="Delete"
                onPress={() => {
                  setActionCount(count => count + 1);
                  setPopoverOpen(false);
                }}
              />
            </View>
          }>
          <Button testID="popover-rich-toggle" variation="outlined" label="Options" onPress={() => setPopoverOpen(true)} />
        </Popover>
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  trigger: { paddingHorizontal: 12, paddingVertical: 8, borderWidth: StyleSheet.hairlineWidth, borderRadius: 8 },
  rich: { gap: 4, alignItems: 'flex-start' },
});

export default TooltipScreen;
