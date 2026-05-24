"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useApp } from "@/context/app-context";
import { Bubble } from "@/components/Bubble";
import type { MainBubble, ViewMode } from "@/lib/types";
import {
  lerpPositions,
  pointerToPercent,
  positionsFromBubbles,
  resolveCollisions,
  resolveCollisionsSoft,
  type BubblePosition,
} from "@/lib/bubble-layout";

type Props = {
  bubbles: MainBubble[];
  mode: ViewMode;
  nextBubbleId?: string;
};

const PUSH_EASE = 0.22;
const SETTLE_EASE = 0.16;

export function BubbleField({ bubbles, mode, nextBubbleId }: Props) {
  const { updateBubblePositions } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  const displayRef = useRef<BubblePosition[]>(positionsFromBubbles(bubbles));
  const targetRef = useRef<BubblePosition[]>(positionsFromBubbles(bubbles));
  const draggingIdRef = useRef<string | null>(null);
  const settlingRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const [positions, setPositions] = useState<BubblePosition[]>(() =>
    positionsFromBubbles(bubbles),
  );
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [isSettling, setIsSettling] = useState(false);

  const draggable = mode === "all" || mode === "calm" || mode === "hidden";

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const tick = useCallback(() => {
    const draggedId = draggingIdRef.current;
    const ease = settlingRef.current ? SETTLE_EASE : PUSH_EASE;

    const next = lerpPositions(
      displayRef.current,
      targetRef.current,
      draggedId,
      ease,
    );
    displayRef.current = next;
    setPositions(next);

    const maxDelta = next.reduce((max, p) => {
      const t = targetRef.current.find((tp) => tp.id === p.id);
      if (!t) return max;
      return Math.max(max, Math.hypot(t.x - p.x, t.y - p.y));
    }, 0);

    const stillMoving =
      (draggingIdRef.current !== null || settlingRef.current) && maxDelta > 0.04;

    if (stillMoving) {
      rafRef.current = requestAnimationFrame(tick);
      return;
    }

    displayRef.current = targetRef.current.map((p) => ({ ...p }));
    setPositions(displayRef.current);
    rafRef.current = null;

    if (settlingRef.current) {
      settlingRef.current = false;
      setIsSettling(false);
      updateBubblePositions(targetRef.current);
    }
  }, [updateBubblePositions]);

  const startLoop = useCallback(() => {
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(tick);
    }
  }, [tick]);

  useEffect(() => {
    if (draggingIdRef.current || settlingRef.current) return;
    const next = positionsFromBubbles(bubbles);
    displayRef.current = next;
    targetRef.current = next;
    setPositions(next);
  }, [bubbles]);

  useEffect(() => () => stopLoop(), [stopLoop]);

  const handleDragStart = useCallback((id: string) => {
    draggingIdRef.current = id;
    settlingRef.current = false;
    setIsSettling(false);
    setDraggingId(id);
  }, []);

  const handleDragMove = useCallback(
    (id: string, clientX: number, clientY: number) => {
      const container = containerRef.current;
      if (!container) return;

      const center = pointerToPercent(clientX, clientY, container);
      const updated = displayRef.current.map((p) =>
        p.id === id ? { id, x: center.x, y: center.y } : p,
      );
      targetRef.current = resolveCollisionsSoft(updated, id);
      startLoop();
    },
    [startLoop],
  );

  const handleDragEnd = useCallback(
    (id: string, clientX: number, clientY: number) => {
      const container = containerRef.current;
      if (!container) return;

      const center = pointerToPercent(clientX, clientY, container);
      const updated = displayRef.current.map((p) =>
        p.id === id ? { id, x: center.x, y: center.y } : p,
      );

      targetRef.current = resolveCollisions(updated, id);
      draggingIdRef.current = null;
      settlingRef.current = true;
      setDraggingId(null);
      setIsSettling(true);
      startLoop();
    },
    [startLoop],
  );

  const getPosition = (id: string, fallback: MainBubble) => {
    const pos = positions.find((p) => p.id === id);
    return pos ?? { x: fallback.x, y: fallback.y };
  };

  const inMotion = draggingId !== null || isSettling;

  return (
    <div ref={containerRef} className="relative h-full w-full touch-none">
      {bubbles.map((bubble) => {
        const pos = getPosition(bubble.id, bubble);
        const isBeingPushed = inMotion && draggingId !== bubble.id;
        return (
          <Bubble
            key={bubble.id}
            bubble={{ ...bubble, x: pos.x, y: pos.y }}
            mode={mode}
            draggable={draggable}
            isDragging={draggingId === bubble.id}
            isBeingPushed={isBeingPushed}
            isFocusTarget={mode === "focus" && bubble.id === nextBubbleId}
            isCalmCurrent={mode === "calm" && bubble.id === nextBubbleId}
            onDragStart={() => handleDragStart(bubble.id)}
            onDragMove={(x, y) => handleDragMove(bubble.id, x, y)}
            onDragEnd={(x, y) => handleDragEnd(bubble.id, x, y)}
          />
        );
      })}
    </div>
  );
}
