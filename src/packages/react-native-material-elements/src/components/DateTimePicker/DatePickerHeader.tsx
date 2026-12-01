import React from 'react';
import { I18nManager, Pressable, View } from 'react-native';
import { Text } from '../Typography';
import { DatePickerLabel } from './DatePickerLabel';
import { NAV_ARROW_HIT_SLOP, getPressedStyle, PickerView } from './DatePicker.utils';
import { datePickerStyles as styles, PickerPalette } from './DateTimePicker.styles';
import { DatePickerMode } from './DateTimePicker.types';
import { formatDate, FormatDateOptions } from './utils';

const HEADER_PATTERNS: Record<DatePickerMode, string> = { date: 'ddd, MMM D', month: 'MMMM YYYY', year: 'YYYY' };

interface DatePickerHeaderProps {
  palette: PickerPalette;
  mode: DatePickerMode;
  headerTitle: string;
  selected: Date | null;
  names: FormatDateOptions;
  testID: string;
}

/** Material header with the title and the formatted selected date. */
export const DatePickerHeader = ({ palette, mode, headerTitle, selected, names, testID }: DatePickerHeaderProps) => {
  const pattern = HEADER_PATTERNS[mode] ?? 'YYYY';

  return (
    <View style={[styles.header, { borderBottomColor: palette.outline }]} testID={`${testID}-header`}>
      <DatePickerLabel palette={palette} style={[styles.headerTitle, { color: palette.secondaryText }]}>
        {headerTitle}
      </DatePickerLabel>
      <DatePickerLabel palette={palette} style={[styles.headerDate]}>
        {selected ? formatDate(selected, pattern, names) : '—'}
      </DatePickerLabel>
    </View>
  );
};

interface DatePickerNavigationProps {
  palette: PickerPalette;
  isIOS: boolean;
  disabled: boolean;
  view: PickerView;
  baseView: PickerView;
  title: string;
  testID: string;
  isPrevDisabled: boolean;
  isNextDisabled: boolean;
  onTitlePress: () => void;
  onStep: (direction: 1 | -1) => void;
}

const NAV_LABELS: Record<PickerView, { prev: string; next: string }> = {
  day: { prev: 'Previous month', next: 'Next month' },
  month: { prev: 'Previous year', next: 'Next year' },
  year: { prev: 'Previous years', next: 'Next years' },
};

interface NavArrowProps {
  direction: 1 | -1;
  glyph: string;
  accessibilityLabel: string;
  isDisabled: boolean;
  palette: PickerPalette;
  isIOS: boolean;
  testID: string;
  onStep: (direction: 1 | -1) => void;
}

const NavArrow = ({ direction, glyph, accessibilityLabel, isDisabled, palette, isIOS, testID, onStep }: NavArrowProps) => {
  const pressedStyle = getPressedStyle(isIOS);

  return (
    <Pressable
      testID={`${testID}-${direction === 1 ? 'next' : 'prev'}`}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: isDisabled }}
      disabled={isDisabled}
      hitSlop={NAV_ARROW_HIT_SLOP}
      onPress={() => onStep(direction)}
      style={state => [styles.navArrow, pressedStyle(state), isDisabled && { opacity: 0.3 }]}>
      <DatePickerLabel palette={palette} style={[styles.navArrowText, { color: isIOS ? palette.accent : palette.secondaryText }]}>
        {glyph}
      </DatePickerLabel>
    </Pressable>
  );
};

const NavChevron = ({ palette, isIOS, rotated }: { palette: PickerPalette; isIOS: boolean; rotated: boolean }) => (
  <Text
    style={[
      styles.chevron,
      { color: isIOS ? palette.accent : palette.secondaryText },
      rotated && { transform: [{ rotate: '180deg' }] },
    ]}>
    {isIOS ? '▶' : '▼'}
  </Text>
);

interface NavTitleProps
  extends Pick<
    DatePickerNavigationProps,
    'palette' | 'isIOS' | 'disabled' | 'view' | 'baseView' | 'title' | 'testID' | 'onTitlePress'
  > {}

const NavTitle = ({ palette, isIOS, disabled, view, baseView, title, testID, onTitlePress }: NavTitleProps) => {
  const pressedStyle = getPressedStyle(isIOS);

  return (
    <Pressable
      testID={`${testID}-title`}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ expanded: view === 'year', disabled }}
      disabled={disabled || (view === 'year' && baseView === 'year')}
      onPress={onTitlePress}
      style={state => [styles.navTitle, pressedStyle(state)]}>
      <DatePickerLabel
        palette={palette}
        style={[isIOS ? styles.iosNavTitleText : styles.navTitleText, isIOS && { color: palette.text }]}>
        {title}
      </DatePickerLabel>
      {baseView === 'year' ? null : <NavChevron palette={palette} isIOS={isIOS} rotated={view === 'year'} />}
    </Pressable>
  );
};

/** Title button (switches to the year list) and the previous / next arrows. */
export const DatePickerNavigation = ({
  palette,
  isIOS,
  disabled,
  view,
  baseView,
  title,
  testID,
  isPrevDisabled,
  isNextDisabled,
  onTitlePress,
  onStep,
}: DatePickerNavigationProps) => {
  const arrowProps = { palette, isIOS, testID, onStep };
  const [prevGlyph, nextGlyph] = I18nManager.isRTL ? ['›', '‹'] : ['‹', '›'];

  return (
    <View style={styles.nav}>
      <NavTitle
        palette={palette}
        isIOS={isIOS}
        disabled={disabled}
        view={view}
        baseView={baseView}
        title={title}
        testID={testID}
        onTitlePress={onTitlePress}
      />
      <View style={styles.navArrows}>
        {/* The arrows mirror in RTL, the previous one points to the end side */}
        <NavArrow
          {...arrowProps}
          direction={-1}
          glyph={prevGlyph}
          accessibilityLabel={NAV_LABELS[view].prev}
          isDisabled={isPrevDisabled || disabled}
        />
        <NavArrow
          {...arrowProps}
          direction={1}
          glyph={nextGlyph}
          accessibilityLabel={NAV_LABELS[view].next}
          isDisabled={isNextDisabled || disabled}
        />
      </View>
    </View>
  );
};
