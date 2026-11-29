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

/**
 * Computes the position of an overlay around its trigger. The preferred `placement` is flipped to the opposite side
 * when it does not fit in the window and the opposite side offers more room. The overlay is kept inside the window.
 */
export const resolvePlacement = ({
  placement,
  anchor,
  size,
  window,
  gap,
  padding,
  flip = true,
}: ResolvePlacementArgs): ResolvedPlacement => {
  let resolved = placement;

  if (flip) {
    const preferredSpace = getAvailableSpace(placement, anchor, window, padding);
    const oppositeSpace = getAvailableSpace(opposites[placement], anchor, window, padding);

    if (preferredSpace < getRequiredSpace(placement, size, gap) && oppositeSpace > preferredSpace) {
      resolved = opposites[placement];
    }
  }

  const isVertical = resolved === 'top' || resolved === 'bottom';
  const anchorCenterX = anchor.x + anchor.width / 2;
  const anchorCenterY = anchor.y + anchor.height / 2;

  const maxLeft = Math.max(padding, window.width - size.width - padding);
  const maxTop = Math.max(padding, window.height - size.height - padding);

  let left: number;
  let top: number;

  if (isVertical) {
    left = clamp(anchorCenterX - size.width / 2, padding, maxLeft);
    top = resolved === 'top' ? anchor.y - gap - size.height : anchor.y + anchor.height + gap;
  } else {
    top = clamp(anchorCenterY - size.height / 2, padding, maxTop);
    left = resolved === 'left' ? anchor.x - gap - size.width : anchor.x + anchor.width + gap;
  }

  const arrowOffset = isVertical
    ? clamp(anchorCenterX - left, ARROW_EDGE_MARGIN, Math.max(ARROW_EDGE_MARGIN, size.width - ARROW_EDGE_MARGIN))
    : clamp(anchorCenterY - top, ARROW_EDGE_MARGIN, Math.max(ARROW_EDGE_MARGIN, size.height - ARROW_EDGE_MARGIN));

  return { placement: resolved, left, top, arrowOffset };
};
