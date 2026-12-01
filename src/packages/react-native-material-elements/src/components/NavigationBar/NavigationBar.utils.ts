import { NavigationBarIcon, NavigationBarItem, NavigationBarLabelVisibility, NavigationBarValue } from './NavigationBar.types';

export const resolveIcon = (icon: NavigationBarIcon | undefined, color: string, selected: boolean) =>
  typeof icon === 'function' ? icon({ color, selected }) : icon;

const getBadgeText = (badge: number | undefined, badgeMax: number) => (badge && badge > badgeMax ? `${badgeMax}+` : badge);

const getAccessibilityLabel = (item: NavigationBarItem, badgeText: string | number | undefined) =>
  item.accessibilityLabel ?? (item.badge ? `${item.label}, ${badgeText}` : item.label);

type ItemPresentationArgs = {
  item: NavigationBarItem;
  selected: boolean;
  activeColor: string;
  inactiveColor: string;
  badgeMax: number;
};

export const getItemPresentation = ({ item, selected, activeColor, inactiveColor, badgeMax }: ItemPresentationArgs) => {
  const color = selected ? activeColor : inactiveColor;
  const sourceIcon = selected ? item.activeIcon ?? item.icon : item.icon;
  const badgeText = getBadgeText(item.badge, badgeMax);

  return {
    color,
    icon: resolveIcon(sourceIcon, color, selected),
    hasBadge: !!item.badge || !!item.badgeDot,
    badgeText,
    accessibilityLabel: getAccessibilityLabel(item, badgeText),
  };
};

export const getItemValue = (item: NavigationBarItem, index: number): NavigationBarValue => item.value ?? index;

export const shouldShowLabel = (isIOS: boolean, labelVisibility: NavigationBarLabelVisibility, selected: boolean) =>
  isIOS || labelVisibility === 'always' || (labelVisibility === 'selected' && selected);
