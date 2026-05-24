"use client";

import { Grid3x3, EyeOff, Leaf, Target } from "lucide-react";
import { useApp } from "@/context/app-context";
import type { ViewMode } from "@/lib/types";
import { cn } from "@/lib/utils";

const MODES: { id: ViewMode; label: string; icon: typeof Grid3x3 }[] = [
  { id: "all", label: "All bubbles", icon: Grid3x3 },
  { id: "focus", label: "Focus", icon: Target },
  { id: "calm", label: "Calm", icon: Leaf },
  { id: "hidden", label: "Hidden", icon: EyeOff },
];

export function ModeSelector() {
  const { mode, setMode, setCurrentView } = useApp();

  const handleSelect = (id: ViewMode) => {
    setMode(id);
    setCurrentView("dashboard");
  };

  return (
    <nav className="flex flex-col gap-0.5">
      {MODES.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => handleSelect(id)}
          className={cn(
            "flex items-center gap-3 rounded-xl px-3 py-1.5 text-left text-sm transition-colors",
            mode === id
              ? "bg-violet-100/80 font-medium text-foreground"
              : "text-foreground/70 hover:bg-violet-50/60",
          )}
        >
          <Icon
            className="size-[18px] shrink-0 text-foreground/65"
            strokeWidth={1.5}
          />
          {label}
        </button>
      ))}
    </nav>
  );
}
