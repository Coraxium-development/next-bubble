"use client";

import { useRef } from "react";
import { Eye, Info } from "lucide-react";
import { motion } from "framer-motion";
import { BubbleShell } from "@/components/BubbleShell";
import type { MainBubble, ViewMode } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  bubble: MainBubble;
  mode: ViewMode;
  isFocusTarget?: boolean;
  isCalmCurrent?: boolean;
  draggable?: boolean;
  isDragging?: boolean;
  isBeingPushed?: boolean;
  onSelect?: () => void;
  onDragStart?: () => void;
  onDragMove?: (clientX: number, clientY: number) => void;
  onDragEnd?: (clientX: number, clientY: number) => void;
};

const FLOAT_VARIANTS = (delay: number) => ({
  animate: {
    y: [0, -8, 4, -6, 0],
    x: [0, 4, -3, 2, 0],
    transition: {
      duration: 14,
      repeat: Infinity,
      ease: "easeInOut" as const,
      delay,
    },
  },
});

function getProgress(bubble: MainBubble) {
  const total = bubble.smallBubbles.length;
  const completed = bubble.smallBubbles.filter((s) => s.completed).length;
  return { completed, total };
}

export function Bubble({
  bubble,
  mode,
  isFocusTarget,
  isCalmCurrent,
  draggable = false,
  isDragging = false,
  isBeingPushed = false,
  onSelect,
  onDragStart,
  onDragMove,
  onDragEnd,
}: Props) {
  const bubbleRef = useRef<HTMLDivElement>(null);
  const draggingLocal = useRef(false);
  const didDrag = useRef(false);
  const floatDelay = (bubble.id.charCodeAt(bubble.id.length - 1) % 10) * 0.4;
  const isHidden = mode === "hidden";
  const isFocusBg = mode === "focus" && !isFocusTarget;
  const isCalmQuiet = mode === "calm" && !isCalmCurrent;
  const { completed, total } = getProgress(bubble);
  const canHoverExpand = mode === "all" && !isDragging;

  const showContent =
    (mode === "all" || isFocusTarget || isCalmCurrent) && !isFocusBg;
  const showCounter = showContent && total > 0 && !isCalmQuiet;
  const showName = showContent && !isCalmQuiet;
  const canDrag = draggable && !isFocusTarget && !isFocusBg;

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!canDrag || e.button !== 0) return;
    e.preventDefault();
    draggingLocal.current = true;
    didDrag.current = false;
    bubbleRef.current?.setPointerCapture(e.pointerId);
    onDragStart?.();
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingLocal.current) return;
    didDrag.current = true;
    onDragMove?.(e.clientX, e.clientY);
  };

  const endDrag = (e: React.PointerEvent) => {
    if (!draggingLocal.current) return;
    draggingLocal.current = false;
    bubbleRef.current?.releasePointerCapture(e.pointerId);
    onDragEnd?.(e.clientX, e.clientY);
  };

  return (
    <motion.div
      ref={bubbleRef}
      variants={isDragging || isBeingPushed ? undefined : FLOAT_VARIANTS(floatDelay)}
      animate={isDragging || isBeingPushed ? false : "animate"}
      style={{
        left: `${isFocusTarget ? 50 : bubble.x}%`,
        top: `${isFocusTarget ? 48 : bubble.y}%`,
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClick={() => {
        if (!didDrag.current) onSelect?.();
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onSelect?.();
      }}
      className={cn(
        "group absolute z-10 -translate-x-1/2 -translate-y-1/2",
        "focus:outline-none select-none",
        canHoverExpand && "hover:z-40",
        canDrag && "cursor-grab active:cursor-grabbing",
        isDragging && "z-30 cursor-grabbing",
        isFocusTarget && "z-20 scale-110",
        isFocusBg && "pointer-events-none opacity-25 scale-75 blur-[1px]",
        isHidden && !isCalmCurrent && "opacity-20 blur-sm scale-90",
        isCalmQuiet && "opacity-50 scale-95",
      )}
    >
      <BubbleShell
        size={isFocusTarget ? "xl" : "md"}
        expandOnHover={canHoverExpand}
        className={cn(
          isFocusBg && "opacity-40",
          isHidden && !isCalmCurrent && "opacity-60",
          isDragging && "scale-105",
        )}
      >
        {showName && (
          <div className="pointer-events-none absolute inset-[10%] sm:inset-[11%]">
            <div
              className={cn(
                "absolute left-1/2 w-full max-w-[8rem] -translate-x-1/2 px-1 text-center transition-opacity duration-300 sm:max-w-[9rem]",
                canHoverExpand
                  ? "top-1/2 -translate-y-1/2 group-hover:pointer-events-none group-hover:opacity-0"
                  : "top-1/2 -translate-y-1/2",
              )}
            >
              <p className="text-[13px] leading-snug font-semibold text-foreground sm:text-sm">
                {bubble.name}
              </p>
              {showCounter && (
                <p className="mt-0.5 text-[11px] font-medium text-foreground/65 sm:text-xs">
                  {completed} of {total}
                </p>
              )}
            </div>

            {canHoverExpand && (
              <div
                className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 px-3"
              >
                <button
                  type="button"
                  className="pointer-events-none inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/90 bg-white/95 px-3 py-2 text-[11px] font-medium text-foreground opacity-0 shadow-sm backdrop-blur-sm transition-[opacity,background-color] duration-300 hover:bg-white group-hover:pointer-events-auto group-hover:opacity-100"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => e.stopPropagation()}
                >
                  <Eye
                    className="size-3.5 shrink-0 text-violet-600"
                    strokeWidth={1.75}
                  />
                  Take a look
                </button>
                <button
                  type="button"
                  className="pointer-events-none inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/90 bg-white/95 px-3 py-2 text-[11px] font-medium text-foreground opacity-0 shadow-sm backdrop-blur-sm transition-[opacity,background-color] duration-300 hover:bg-white group-hover:pointer-events-auto group-hover:opacity-100"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => e.stopPropagation()}
                >
                  <Info
                    className="size-3.5 shrink-0 text-violet-600"
                    strokeWidth={1.75}
                  />
                  Details
                </button>
              </div>
            )}
          </div>
        )}
      </BubbleShell>
    </motion.div>
  );
}
