"use client";

import {
  Plus,
  Settings,
  Trophy,
  UserCircle,
  UserRound,
  Heart,
} from "lucide-react";
import { useApp } from "@/context/app-context";
import { DashboardDropdown } from "@/components/DashboardDropdown";
import { ModeSelector } from "@/components/ModeSelector";
import { SidebarLogo } from "@/components/SidebarLogo";
import { SidebarMascot } from "@/components/SidebarMascot";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  onStartBubble: () => void;
};

const ICON_STROKE = 1.5;

const NAV_ITEMS = [
  { id: "wins" as const, label: "Wins", icon: Trophy },
  { id: "personalise" as const, label: "Personalise", icon: UserRound },
  { id: "settings" as const, label: "Settings", icon: Settings },
  { id: "account" as const, label: "Account", icon: UserCircle },
];

export function Sidebar({ onStartBubble }: Props) {
  const { currentView, setCurrentView } = useApp();

  return (
    <aside className="flex h-full w-[220px] shrink-0 flex-col border-r border-violet-100/70 bg-white px-5 py-7">
      {/* Logo */}
      <div className="mb-9 flex items-center gap-3 px-0.5">
        <SidebarLogo />
        <span className="text-[1.35rem] font-semibold tracking-tight text-foreground">
          Next Bubble
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 overflow-y-auto">
        {/* Dashboard */}
        <div>
          <p className="mb-2.5 px-3 text-[10px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
            Dashboard
          </p>
          <DashboardDropdown />
        </div>

        {/* Mode */}
        <div>
          <p className="mb-2.5 px-3 text-[10px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
            Mode
          </p>
          <ModeSelector />
        </div>

        {/* Secondary nav */}
        <nav className="flex flex-col gap-0.5 border-t border-violet-100/80 pt-3">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setCurrentView(id)}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-1.5 text-left text-sm transition-colors",
                currentView === id
                  ? "bg-violet-100/70 font-medium text-foreground"
                  : "text-foreground/75 hover:bg-violet-50/50",
              )}
            >
              <Icon
                className="size-[18px] shrink-0 text-foreground/65"
                strokeWidth={ICON_STROKE}
              />
              {label}
            </button>
          ))}
        </nav>
      </div>

      {/* Promo card + CTA */}
      <div className=" shrink-0 space-y-4 pt-2">
        <div className="rounded-2xl border border-violet-100/80 bg-white px-4 pb-5 pt-5 shadow-[0_4px_24px_rgba(139,92,246,0.08)]">
          <SidebarMascot />
          <p className="text-center text-sm leading-snug font-semibold text-foreground">
            Tiny steps,
            <br />
            lighter days.
          </p>
          <div className="mt-4 flex justify-center">
            <Heart
              className="size-4 fill-violet-500 text-violet-500"
              strokeWidth={ICON_STROKE}
              aria-hidden
            />
          </div>
        </div>

        <Button
          onClick={onStartBubble}
          className="h-12 w-full gap-2 rounded-xl bg-violet-600 text-[15px] font-medium text-white shadow-md shadow-violet-300/35 hover:bg-violet-700"
        >
          <Plus className="size-4" strokeWidth={2.25} />
          Start a bubble
        </Button>
      </div>
    </aside>
  );
}
