import React from 'react';
import { I18nManager, Pressable, View } from 'react-native';
import { Text } from '../Typography';
import { DatePickerLabel } from './DatePickerLabel';
import { NAV_ARROW_HIT_SLOP, getPressedStyle, PickerView } from './DatePicker.utils';
import { datePickerStyles as styles, PickerPalette } from './DateTimePicker.styles';
import { DatePickerMode } from './DateTimePicker.types';
import { formatDate, FormatDateOptions } from './utils';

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
  const pattern = mode === 'date' ? 'ddd, MMM D' : mode === 'month' ? 'MMMM YYYY' : 'YYYY';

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
  const pressedStyle = getPressedStyle(isIOS);
  const arrowColor = isIOS ? palette.accent : palette.secondaryText;
  const isRTL = I18nManager.isRTL;

  const arrow = (direction: 1 | -1, glyph: string, accessibilityLabel: string, isDisabled: boolean) => (
    <Pressable
      testID={`${testID}-${direction === 1 ? 'next' : 'prev'}`}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: isDisabled || disabled }}
      disabled={isDisabled || disabled}
      hitSlop={NAV_ARROW_HIT_SLOP}
      onPress={() => onStep(direction)}
      style={state => [styles.navArrow, pressedStyle(state), (isDisabled || disabled) && { opacity: 0.3 }]}>
      <DatePickerLabel palette={palette} style={[styles.navArrowText, { color: arrowColor }]}>
        {glyph}
      </DatePickerLabel>
    </Pressable>
  );

  return (
    <View style={styles.nav}>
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
        {baseView === 'year' ? null : (
          <Text
            style={[
              styles.chevron,
              { color: isIOS ? palette.accent : palette.secondaryText },
              view === 'year' && { transform: [{ rotate: '180deg' }] },
            ]}>
            {isIOS ? '▶' : '▼'}
          </Text>
        )}
      </Pressable>
      <View style={styles.navArrows}>
        {/* The arrows mirror in RTL, the previous one points to the end side */}
        {arrow(-1, isRTL ? '›' : '‹', NAV_LABELS[view].prev, isPrevDisabled)}
        {arrow(1, isRTL ? '‹' : '›', NAV_LABELS[view].next, isNextDisabled)}
      </View>
    </View>
  );
};
