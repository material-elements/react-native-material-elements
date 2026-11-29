import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Modal, Pressable, StyleProp, StyleSheet, TextStyle, View } from 'react-native';
import { IOS_DISABLED_OPACITY, IOS_PRESSED_OPACITY, useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { Text } from '../Typography';
import { datePickerStyles as styles, getPickerPalette, modalStyles } from './DateTimePicker.styles';
import { DatePickerModalProps, DatePickerProps } from './DateTimePicker.types';
import { WheelColumn } from './Wheel';
import {
  addMonths,
  clampDate,
  DEFAULT_MONTH_NAMES,
  formatDate,
  getDaysInMonth,
  getMonthMatrix,
  getWeekdayNames,
  isDateDisabled,
  isSameDay,
  isSameMonth,
  isValidDate,
  normalizeDateRange,
  startOfDay,
} from './utils';

type PickerView = 'day' | 'month' | 'year';

const YEARS_PER_PAGE = 12;
const WHEEL_YEAR_SPAN = 100;

const startOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1);
const firstChar = (text: string) => Array.from(text)[0] ?? '';
const shortName = (text: string) => Array.from(text).slice(0, 3).join('');

export const DatePicker = React.forwardRef<View, DatePickerProps>(
  (
    {
      value,
      defaultValue,
      onChange,
      minimumDate,
      maximumDate,
      mode = 'date',
      firstDayOfWeek = 0,
      monthNames,
      dayNames,
      display = 'calendar',
      headerTitle = 'Select date',
      disabled = false,
      design,
      style,
      sx,
      testID = 'date-picker-test-id',
    },
    ref,
  ) => {
    const themeColors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const isIOS = useDesign(design) === 'ios';
    const disabledOpacity = isIOS ? IOS_DISABLED_OPACITY : 0.6;
    const palette = useMemo(() => getPickerPalette(isIOS, themeColors, iosColors), [isIOS, themeColors, iosColors]);
    const range = useMemo(() => normalizeDateRange(minimumDate, maximumDate), [minimumDate, maximumDate]);
    const names = useMemo(() => ({ monthNames, dayNames }), [monthNames, dayNames]);
    const months = monthNames?.length === 12 ? monthNames : DEFAULT_MONTH_NAMES;
    const today = startOfDay(new Date());
    const baseView: PickerView = mode === 'year' ? 'year' : mode === 'month' ? 'month' : 'day';

    const isControlled = value !== undefined;
    const [innerValue, setInnerValue] = useState(defaultValue);
    const rawValue = isControlled ? value : innerValue;
    const selected = isValidDate(rawValue) ? rawValue : null;
    const selectedTime = selected?.getTime();

    const [view, setView] = useState<PickerView>(baseView);
    const [cursor, setCursor] = useState(() => startOfMonth(selected ?? clampDate(today, range.minimumDate, range.maximumDate)));
    const [yearPage, setYearPage] = useState(() => cursor.getFullYear() - 4);

    useEffect(() => setView(baseView), [baseView]);

    useEffect(() => {
      if (selectedTime !== undefined) {
        const date = new Date(selectedTime);
        setCursor(prev => (isSameMonth(prev, date) ? prev : startOfMonth(date)));
      }
    }, [selectedTime]);

    const commit = useCallback(
      (next: Date) => {
        if (!isControlled) {
          setInnerValue(next);
        }
        onChange?.(next);
      },
      [isControlled, onChange],
    );

    // Builds a date from its parts, reducing the day to fit the month, keeping the time of the current value
    const commitParts = (year: number, month: number, day: number) => {
      const safeDay = Math.min(day, getDaysInMonth(year, month));
      commit(
        clampDate(
          new Date(year, month, safeDay, selected?.getHours() ?? 0, selected?.getMinutes() ?? 0, selected?.getSeconds() ?? 0),
          range.minimumDate,
          range.maximumDate,
        ),
      );
    };

    const openYearView = () => {
      setYearPage(cursor.getFullYear() - 4);
      setView('year');
    };

    const onTitlePress = () => {
      if (view === 'year') {
        setView(baseView);
      } else {
        openYearView();
      }
    };

    const pickYear = (year: number) => {
      if (mode === 'year') {
        commitParts(year, selected?.getMonth() ?? cursor.getMonth(), selected?.getDate() ?? 1);
        return;
      }
      setCursor(startOfMonth(clampDate(new Date(year, cursor.getMonth(), 1), range.minimumDate, range.maximumDate)));
      setView(baseView);
    };

    const step = (direction: 1 | -1) => {
      if (view === 'day') {
        setCursor(addMonths(cursor, direction));
      } else if (view === 'month') {
        setCursor(addMonths(cursor, direction * 12));
      } else {
        setYearPage(page => page + direction * YEARS_PER_PAGE);
      }
    };

    const minYear = range.minimumDate?.getFullYear();
    const maxYear = range.maximumDate?.getFullYear();
    const isYearDisabled = (year: number) =>
      (minYear !== undefined && year < minYear) || (maxYear !== undefined && year > maxYear);
    const isMonthDisabled = (year: number, month: number) =>
      isDateDisabled(new Date(year, month, getDaysInMonth(year, month)), range.minimumDate, undefined) ||
      isDateDisabled(new Date(year, month, 1), undefined, range.maximumDate);

    const isPrevDisabled = () => {
      if (view === 'day') {
        return isDateDisabled(new Date(cursor.getFullYear(), cursor.getMonth(), 0), range.minimumDate, undefined);
      }
      return minYear !== undefined && (view === 'month' ? cursor.getFullYear() <= minYear : yearPage <= minYear);
    };

    const isNextDisabled = () => {
      if (view === 'day') {
        return isDateDisabled(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1), undefined, range.maximumDate);
      }
      return (
        maxYear !== undefined && (view === 'month' ? cursor.getFullYear() >= maxYear : yearPage + YEARS_PER_PAGE - 1 >= maxYear)
      );
    };

    const pressedStyle = ({ pressed }: { pressed: boolean }) => pressed && { opacity: isIOS ? IOS_PRESSED_OPACITY : 0.6 };
    const label = (children: React.ReactNode, extra: StyleProp<TextStyle>[] = []) => (
      <Text style={[{ color: palette.text, fontFamily: palette.fontFamily }, ...extra]}>{children}</Text>
    );

    const renderHeader = () => {
      if (isIOS || !headerTitle) {
        return null;
      }
      const pattern = mode === 'date' ? 'ddd, MMM D' : mode === 'month' ? 'MMMM YYYY' : 'YYYY';
      return (
        <View style={[styles.header, { borderBottomColor: palette.outline }]} testID={`${testID}-header`}>
          {label(headerTitle, [styles.headerTitle, { color: palette.secondaryText }])}
          {label(selected ? formatDate(selected, pattern, names) : '—', [styles.headerDate])}
        </View>
      );
    };

    const renderNavigation = () => {
      const title =
        view === 'day'
          ? `${months[cursor.getMonth()]} ${cursor.getFullYear()}`
          : view === 'month'
          ? `${cursor.getFullYear()}`
          : `${yearPage} – ${yearPage + YEARS_PER_PAGE - 1}`;
      const arrowColor = isIOS ? palette.accent : palette.secondaryText;
      const prevLabel = view === 'day' ? 'Previous month' : view === 'month' ? 'Previous year' : 'Previous years';
      const nextLabel = view === 'day' ? 'Next month' : view === 'month' ? 'Next year' : 'Next years';
      const arrow = (direction: 1 | -1, glyph: string, accessibilityLabel: string, isDisabled: boolean) => (
        <Pressable
          testID={`${testID}-${direction === 1 ? 'next' : 'prev'}`}
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel}
          accessibilityState={{ disabled: isDisabled || disabled }}
          disabled={isDisabled || disabled}
          onPress={() => step(direction)}
          style={state => [styles.navArrow, pressedStyle(state), (isDisabled || disabled) && { opacity: 0.3 }]}>
          {label(glyph, [styles.navArrowText, { color: arrowColor }])}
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
            {label(title, [isIOS ? styles.iosNavTitleText : styles.navTitleText, isIOS && { color: palette.text }])}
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
            {arrow(-1, '‹', prevLabel, isPrevDisabled())}
            {arrow(1, '›', nextLabel, isNextDisabled())}
          </View>
        </View>
      );
    };

    const renderDays = () => {
      const matrix = getMonthMatrix(cursor.getFullYear(), cursor.getMonth(), firstDayOfWeek);
      const weekdays = getWeekdayNames(firstDayOfWeek, dayNames);

      return (
        <View>
          <View style={styles.weekRow}>
            {weekdays.map((name, index) => (
              <Text
                key={`${name}-${index}`}
                style={[styles.weekday, { color: palette.secondaryText, fontFamily: palette.fontFamily }]}>
                {firstChar(name)}
              </Text>
            ))}
          </View>
          {matrix.map((week, weekIndex) => (
            <View key={weekIndex} style={styles.weekRowDays}>
              {week.map((date, dayIndex) => {
                if (!date) {
                  return <View key={`empty-${dayIndex}`} style={styles.dayCell} />;
                }
                const isSelected = isSameDay(date, selected);
                const isToday = isSameDay(date, today);
                const isOutOfRange = isDateDisabled(date, range.minimumDate, range.maximumDate);
                const isDisabled = isOutOfRange || disabled;

                return (
                  <Pressable
                    key={dayIndex}
                    testID={`${testID}-day-${formatDate(date, 'YYYY-MM-DD')}`}
                    accessibilityRole="button"
                    accessibilityLabel={formatDate(date, 'dddd, MMMM D, YYYY', names)}
                    accessibilityState={{ selected: isSelected, disabled: isDisabled }}
                    disabled={isDisabled}
                    onPress={() => commitParts(date.getFullYear(), date.getMonth(), date.getDate())}
                    style={state => [
                      styles.dayCell,
                      pressedStyle(state),
                      isDisabled && { opacity: isIOS ? IOS_DISABLED_OPACITY : 0.38 },
                    ]}>
                    <View
                      style={[
                        styles.day,
                        isSelected && { backgroundColor: palette.accent },
                        isToday && !isSelected && [styles.todayDay, { borderColor: palette.accent }],
                      ]}>
                      {label(date.getDate(), [
                        isIOS ? styles.iosDayText : styles.dayText,
                        isToday && { color: palette.accent },
                        isSelected && { color: palette.onAccent, fontWeight: '600' },
                      ])}
                    </View>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </View>
      );
    };

    const renderGrid = (items: { key: string; label: string; selected: boolean; disabled: boolean; onPress: () => void }[]) => (
      <View style={styles.grid}>
        {items.map(item => (
          <View key={item.key} style={styles.gridCell}>
            <Pressable
              testID={`${testID}-${item.key}`}
              accessibilityRole="button"
              accessibilityState={{ selected: item.selected, disabled: item.disabled || disabled }}
              disabled={item.disabled || disabled}
              onPress={item.onPress}
              style={state => [
                styles.gridItem,
                pressedStyle(state),
                item.selected && { backgroundColor: palette.accent },
                (item.disabled || disabled) && { opacity: isIOS ? IOS_DISABLED_OPACITY : 0.38 },
              ]}>
              {label(item.label, [item.selected && { color: palette.onAccent, fontWeight: '600' }])}
            </Pressable>
          </View>
        ))}
      </View>
    );

    const renderMonths = () =>
      renderGrid(
        months.map((name, index) => ({
          key: `month-${index}`,
          label: shortName(name),
          selected: !!selected && selected.getFullYear() === cursor.getFullYear() && selected.getMonth() === index,
          disabled: isMonthDisabled(cursor.getFullYear(), index),
          onPress: () => {
            commitParts(cursor.getFullYear(), index, selected?.getDate() ?? 1);
          },
        })),
      );

    const renderYears = () =>
      renderGrid(
        Array.from({ length: YEARS_PER_PAGE }, (_, index) => {
          const year = yearPage + index;
          return {
            key: `year-${year}`,
            label: String(year),
            selected: selected?.getFullYear() === year,
            disabled: isYearDisabled(year),
            onPress: () => pickYear(year),
          };
        }),
      );

    const renderWheels = () => {
      const base = selected ?? clampDate(today, range.minimumDate, range.maximumDate);
      const year = base.getFullYear();
      const firstYear = Math.min(range.minimumDate?.getFullYear() ?? today.getFullYear() - WHEEL_YEAR_SPAN, year);
      const lastYear = Math.max(range.maximumDate?.getFullYear() ?? today.getFullYear() + WHEEL_YEAR_SPAN, year);
      const yearOptions = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => ({
        label: String(firstYear + i),
        value: firstYear + i,
      }));
      const monthOptions = months.map((name, index) => ({ label: name, value: index }));
      const dayOptions = Array.from({ length: getDaysInMonth(year, base.getMonth()) }, (_, i) => ({
        label: String(i + 1),
        value: i + 1,
      }));
      const textStyle = { color: palette.text, fontSize: 20, fontFamily: palette.fontFamily };
      const common = { selectionColor: palette.selection, textStyle, disabled };

      return (
        <View style={styles.wheels}>
          {mode !== 'year' && (
            <WheelColumn
              {...common}
              testID={`${testID}-wheel-month`}
              accessibilityLabel="Month"
              width={mode === 'date' ? 140 : 160}
              options={monthOptions}
              selectedIndex={base.getMonth()}
              loop
              onSelect={index => commitParts(year, index, base.getDate())}
            />
          )}
          {mode === 'date' && (
            <WheelColumn
              {...common}
              testID={`${testID}-wheel-day`}
              accessibilityLabel="Day"
              width={60}
              options={dayOptions}
              selectedIndex={base.getDate() - 1}
              onSelect={index => commitParts(year, base.getMonth(), index + 1)}
            />
          )}
          <WheelColumn
            {...common}
            testID={`${testID}-wheel-year`}
            accessibilityLabel="Year"
            width={mode === 'year' ? 160 : 90}
            options={yearOptions}
            selectedIndex={year - firstYear}
            onSelect={index => commitParts(firstYear + index, base.getMonth(), base.getDate())}
          />
        </View>
      );
    };

    const useWheels = isIOS && display === 'wheel';

    return (
      <View
        ref={ref}
        testID={testID}
        style={[
          styles.container,
          isIOS ? styles.iosContainer : styles.materialContainer,
          { backgroundColor: palette.surface },
          disabled && { opacity: disabledOpacity },
          sx && generateElementStyles(sx),
          style,
        ]}>
        {useWheels ? (
          renderWheels()
        ) : (
          <>
            {renderHeader()}
            {renderNavigation()}
            {view === 'day' ? renderDays() : view === 'month' ? renderMonths() : renderYears()}
          </>
        )}
      </View>
    );
  },
);

DatePicker.displayName = 'DatePicker';

type ModalContentProps = Omit<
  DatePickerModalProps,
  'visible' | 'onClose' | 'onConfirm' | 'title' | 'confirmLabel' | 'cancelLabel'
> &
  Pick<DatePickerModalProps, 'onClose' | 'onConfirm' | 'title' | 'confirmLabel' | 'cancelLabel'>;

const DatePickerModalContent = ({
  value,
  onClose,
  onConfirm,
  title = 'Select date',
  confirmLabel,
  cancelLabel = 'Cancel',
  design,
  style,
  testID = 'date-picker-modal-test-id',
  ...props
}: ModalContentProps) => {
  const themeColors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const isIOS = useDesign(design) === 'ios';
  const palette = getPickerPalette(isIOS, themeColors, iosColors);
  const [draft, setDraft] = useState<Date | null>(isValidDate(value) ? value : null);

  const actionStyle = ({ pressed }: { pressed: boolean }) => [
    modalStyles.action,
    isIOS && modalStyles.iosAction,
    pressed && { opacity: isIOS ? IOS_PRESSED_OPACITY : 0.6 },
  ];
  const actionText = [modalStyles.actionText, isIOS && modalStyles.iosActionText, { color: palette.accent }];

  const confirm = () => {
    if (draft) {
      onConfirm?.(draft);
      onClose?.();
    }
  };

  return (
    <View
      testID={`${testID}-card`}
      style={[
        modalStyles.card,
        isIOS ? modalStyles.iosCard : modalStyles.materialCard,
        { backgroundColor: palette.surface },
        StyleSheet.flatten(style),
      ]}>
      <DatePicker
        {...props}
        design={design}
        value={draft}
        onChange={setDraft}
        headerTitle={title}
        testID={testID}
        style={modalStyles.bare}
      />
      <View style={[modalStyles.actions, isIOS && modalStyles.iosActions, isIOS && { borderTopColor: palette.outline }]}>
        <Pressable testID={`${testID}-cancel`} accessibilityRole="button" onPress={onClose} style={actionStyle}>
          <Text style={actionText}>{cancelLabel}</Text>
        </Pressable>
        <Pressable
          testID={`${testID}-confirm`}
          accessibilityRole="button"
          accessibilityState={{ disabled: !draft }}
          disabled={!draft}
          onPress={confirm}
          style={state => [actionStyle(state), !draft && { opacity: isIOS ? IOS_DISABLED_OPACITY : 0.38 }]}>
          <Text style={[actionText, isIOS && modalStyles.confirmText]}>{confirmLabel ?? (isIOS ? 'Done' : 'OK')}</Text>
        </Pressable>
      </View>
    </View>
  );
};

/** A `DatePicker` in a centered modal with cancel and confirm buttons. */
export const DatePickerModal = ({ visible = false, onClose, design, ...props }: DatePickerModalProps) => {
  const iosColors = useIOSColors();
  const isIOS = useDesign(design) === 'ios';
  const testID = props.testID ?? 'date-picker-modal-test-id';
  const overlayColor = isIOS ? iosColors.overlay : 'rgba(0,0,0,0.5)';

  return (
    <Modal transparent statusBarTranslucent animationType="fade" visible={visible} onRequestClose={onClose}>
      <View style={[modalStyles.root, { backgroundColor: overlayColor }]}>
        <Pressable
          style={StyleSheet.absoluteFill}
          testID={`${testID}-backdrop`}
          accessibilityRole="button"
          accessibilityLabel="Close"
          onPress={onClose}
        />
        <DatePickerModalContent {...props} testID={testID} design={design} onClose={onClose} />
      </View>
    </Modal>
  );
};
