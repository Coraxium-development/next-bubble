"use client";

import { useState } from "react";
import { ChevronDown, Home, Plus } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useApp } from "@/context/app-context";
import { NewDashboardModal } from "@/components/NewDashboardModal";
import { cn } from "@/lib/utils";

export function DashboardDropdown() {
  const { dashboards, activeDashboardId, selectDashboard, createDashboard } =
    useApp();
  const [newOpen, setNewOpen] = useState(false);

  const active = dashboards.find((d) => d.id === activeDashboardId);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          className={cn(
            "flex w-full items-center gap-2.5 rounded-xl border border-violet-100/90 bg-white px-3.5 py-3 text-left text-sm font-medium text-foreground shadow-[0_1px_8px_rgba(139,92,246,0.06)] transition-colors",
            "hover:border-violet-200 hover:bg-violet-50/30",
            "data-popup-open:border-violet-200 data-popup-open:bg-violet-50/40",
          )}
        >
          <Home className="size-[18px] shrink-0 text-foreground/60" strokeWidth={1.5} />
          <span className="flex-1 truncate">{active?.name ?? "Home"}</span>
          <ChevronDown className="size-4 shrink-0 text-foreground/40" strokeWidth={1.5} />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          className="w-56 border-violet-100 bg-white/95"
        >
          {dashboards.map((d) => (
            <DropdownMenuItem
              key={d.id}
              onClick={() => selectDashboard(d.id)}
              className={cn(
                "text-foreground",
                d.id === activeDashboardId && "bg-violet-50 font-medium",
              )}
            >
              {d.name}
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator className="bg-violet-100" />
          <DropdownMenuItem
            onClick={() => setNewOpen(true)}
            className="text-foreground"
          >
            <Plus className="size-4" />
            Add dashboard
          </DropdownMenuItem>
          <DropdownMenuItem
            disabled
            className="text-muted-foreground"
          >
            Manage dashboards
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <NewDashboardModal
        open={newOpen}
        onOpenChange={setNewOpen}
        onCreate={createDashboard}
      />
    </>
  );
}
