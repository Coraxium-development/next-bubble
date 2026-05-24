import type { BubbleColor } from "./types";

export const BUBBLE_COLOR_STYLES: Record<
  BubbleColor,
  { ring: string; glow: string; fill: string }
> = {
  lavender: {
    ring: "border-violet-300/60",
    glow: "shadow-[0_0_40px_rgba(167,139,250,0.25)]",
    fill: "from-violet-200/25 to-white/10",
  },
  rose: {
    ring: "border-rose-300/60",
    glow: "shadow-[0_0_40px_rgba(251,113,133,0.2)]",
    fill: "from-rose-200/25 to-white/10",
  },
  sky: {
    ring: "border-sky-300/60",
    glow: "shadow-[0_0_40px_rgba(125,211,252,0.2)]",
    fill: "from-sky-200/25 to-white/10",
  },
  mint: {
    ring: "border-emerald-300/60",
    glow: "shadow-[0_0_40px_rgba(110,231,183,0.2)]",
    fill: "from-emerald-200/25 to-white/10",
  },
  peach: {
    ring: "border-orange-300/60",
    glow: "shadow-[0_0_40px_rgba(253,186,116,0.2)]",
    fill: "from-orange-200/25 to-white/10",
  },
  lilac: {
    ring: "border-purple-300/60",
    glow: "shadow-[0_0_40px_rgba(192,132,252,0.25)]",
    fill: "from-purple-200/25 to-white/10",
  },
};

export const BUBBLE_COLORS: BubbleColor[] = [
  "lavender",
  "rose",
  "sky",
  "mint",
  "peach",
  "lilac",
];
