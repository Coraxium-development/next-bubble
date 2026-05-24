import type { MainBubble } from "./types";

export type BubblePosition = { id: string; x: number; y: number };

/** Half-width of bubble body as % of field (tighter than circle — reduces side gaps) */
export const BUBBLE_RX = 5.4;
/** Half-height of bubble body as % of field */
export const BUBBLE_RY = 6.8;

/** @deprecated use BUBBLE_RX — kept for reference */
export const BUBBLE_RADIUS = BUBBLE_RX;

type CollisionOptions = {
  iterations?: number;
  /** 0–1, how much overlap to resolve per pass (lower = softer) */
  softness?: number;
};

export function positionsFromBubbles(bubbles: MainBubble[]): BubblePosition[] {
  return bubbles.map((b) => ({ id: b.id, x: b.x, y: b.y }));
}

export function clampBubblePosition(x: number, y: number): { x: number; y: number } {
  return {
    x: Math.min(92, Math.max(8, x)),
    y: Math.min(88, Math.max(12, y)),
  };
}

/**
 * AABB-style separation on the axis of least penetration —
 * side hits slide horizontally, top/bottom hits slide vertically.
 */
function separatePair(
  a: BubblePosition,
  b: BubblePosition,
  draggedId: string,
  softness: number,
) {
  let dx = b.x - a.x;
  let dy = b.y - a.y;

  if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) {
    dx = (Math.random() - 0.5) * 0.2;
    dy = (Math.random() - 0.5) * 0.2;
  }

  const overlapX = BUBBLE_RX * 2 - Math.abs(dx);
  const overlapY = BUBBLE_RY * 2 - Math.abs(dy);

  if (overlapX <= 0 || overlapY <= 0) return;

  let pushX = 0;
  let pushY = 0;

  if (overlapX <= overlapY) {
    const push = overlapX * softness;
    pushX = Math.sign(dx || 1) * push;
  } else {
    const push = overlapY * softness;
    pushY = Math.sign(dy || 1) * push;
  }

  const aDragged = a.id === draggedId;
  const bDragged = b.id === draggedId;

  if (aDragged && !bDragged) {
    b.x += pushX;
    b.y += pushY;
  } else if (bDragged && !aDragged) {
    a.x -= pushX;
    a.y -= pushY;
  } else if (!aDragged && !bDragged) {
    a.x -= pushX * 0.5;
    a.y -= pushY * 0.5;
    b.x += pushX * 0.5;
    b.y += pushY * 0.5;
  }
}

function clampAll(positions: BubblePosition[]) {
  for (const p of positions) {
    const clamped = clampBubblePosition(p.x, p.y);
    p.x = clamped.x;
    p.y = clamped.y;
  }
}

/** Full separation — used when drag ends to settle layout */
export function resolveCollisions(
  positions: BubblePosition[],
  draggedId: string,
): BubblePosition[] {
  return resolveCollisionsWithOptions(positions, draggedId, {
    iterations: 8,
    softness: 0.5,
  });
}

/** Gentle separation while dragging — bubbles ease apart over multiple frames */
export function resolveCollisionsSoft(
  positions: BubblePosition[],
  draggedId: string,
): BubblePosition[] {
  return resolveCollisionsWithOptions(positions, draggedId, {
    iterations: 2,
    softness: 0.32,
  });
}

function resolveCollisionsWithOptions(
  positions: BubblePosition[],
  draggedId: string,
  { iterations = 6, softness = 0.4 }: CollisionOptions,
): BubblePosition[] {
  const result = positions.map((p) => ({ ...p }));

  for (let iter = 0; iter < iterations; iter++) {
    for (let i = 0; i < result.length; i++) {
      for (let j = i + 1; j < result.length; j++) {
        separatePair(result[i], result[j], draggedId, softness);
      }
    }
    clampAll(result);
  }

  return result;
}

/** Smooth display positions toward targets — dragged bubble snaps, others glide */
export function lerpPositions(
  current: BubblePosition[],
  target: BubblePosition[],
  draggedId: string | null,
  ease = 0.24,
): BubblePosition[] {
  return current.map((c) => {
    const t = target.find((p) => p.id === c.id);
    if (!t) return c;
    if (c.id === draggedId) return { ...t };

    return {
      id: c.id,
      x: c.x + (t.x - c.x) * ease,
      y: c.y + (t.y - c.y) * ease,
    };
  });
}

export function pointerToPercent(
  clientX: number,
  clientY: number,
  container: HTMLElement,
): { x: number; y: number } {
  const cRect = container.getBoundingClientRect();
  const x = ((clientX - cRect.left) / cRect.width) * 100;
  const y = ((clientY - cRect.top) / cRect.height) * 100;
  return clampBubblePosition(x, y);
}

export function getBubbleCenterFromElement(
  element: HTMLElement,
  container: HTMLElement,
): { x: number; y: number } {
  const cRect = container.getBoundingClientRect();
  const bRect = element.getBoundingClientRect();
  const x =
    ((bRect.left + bRect.width / 2 - cRect.left) / cRect.width) * 100;
  const y =
    ((bRect.top + bRect.height / 2 - cRect.top) / cRect.height) * 100;
  return clampBubblePosition(x, y);
}
