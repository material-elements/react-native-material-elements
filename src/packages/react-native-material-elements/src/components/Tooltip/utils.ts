import { TooltipPlacement } from './Tooltip.types';

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface ResolvePlacementArgs {
  placement: TooltipPlacement;
  /** Position of the trigger in the window */
  anchor: Rect;
  /** Size of the overlay */
  size: Size;
  window: Size;
  /** Space between the trigger and the overlay */
  gap: number;
  /** Minimum space between the overlay and the window edges */
  padding: number;
  flip?: boolean;
}

export interface ResolvedPlacement {
  placement: TooltipPlacement;
  left: number;
  top: number;
  /** Distance of the arrow center from the leading edge of the overlay (left for top/bottom, top for left/right) */
  arrowOffset: number;
}

export const ARROW_SIZE = 10;
// Half of the diagonal of the rotated arrow square, the part of the arrow that sticks out of the overlay
export const ARROW_PROTRUSION = 7;
const ARROW_EDGE_MARGIN = 14;

const opposites: Record<TooltipPlacement, TooltipPlacement> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };

export const getAvailableSpace = (placement: TooltipPlacement, anchor: Rect, window: Size, padding: number) => {
  switch (placement) {
    case 'top':
      return anchor.y - padding;
    case 'bottom':
      return window.height - padding - (anchor.y + anchor.height);
    case 'left':
      return anchor.x - padding;
    default:
      return window.width - padding - (anchor.x + anchor.width);
  }
};

const getRequiredSpace = (placement: TooltipPlacement, size: Size, gap: number) =>
  gap + (placement === 'top' || placement === 'bottom' ? size.height : size.width);

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));

const flipPlacement = ({
  placement,
  anchor,
  size,
  window,
  gap,
  padding,
  flip = true,
}: ResolvePlacementArgs): TooltipPlacement => {
  if (!flip) {
    return placement;
  }
  const preferredSpace = getAvailableSpace(placement, anchor, window, padding);
  const oppositeSpace = getAvailableSpace(opposites[placement], anchor, window, padding);
  const doesNotFit = preferredSpace < getRequiredSpace(placement, size, gap);

  return doesNotFit && oppositeSpace > preferredSpace ? opposites[placement] : placement;
};

const getArrowOffset = (center: number, start: number, length: number) =>
  clamp(center - start, ARROW_EDGE_MARGIN, Math.max(ARROW_EDGE_MARGIN, length - ARROW_EDGE_MARGIN));

/**
 * Computes the position of an overlay around its trigger. The preferred `placement` is flipped to the opposite side
 * when it does not fit in the window and the opposite side offers more room. The overlay is kept inside the window.
 */
export const resolvePlacement = (args: ResolvePlacementArgs): ResolvedPlacement => {
  const { anchor, size, window, gap, padding } = args;
  const resolved = flipPlacement(args);
  const isVertical = resolved === 'top' || resolved === 'bottom';
  const anchorCenterX = anchor.x + anchor.width / 2;
  const anchorCenterY = anchor.y + anchor.height / 2;

  if (isVertical) {
    const maxLeft = Math.max(padding, window.width - size.width - padding);
    const left = clamp(anchorCenterX - size.width / 2, padding, maxLeft);
    const top = resolved === 'top' ? anchor.y - gap - size.height : anchor.y + anchor.height + gap;
    return { placement: resolved, left, top, arrowOffset: getArrowOffset(anchorCenterX, left, size.width) };
  }

  const maxTop = Math.max(padding, window.height - size.height - padding);
  const top = clamp(anchorCenterY - size.height / 2, padding, maxTop);
  const left = resolved === 'left' ? anchor.x - gap - size.width : anchor.x + anchor.width + gap;
  return { placement: resolved, left, top, arrowOffset: getArrowOffset(anchorCenterY, top, size.height) };
};
