"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Plus, Search, Bell, User } from "lucide-react";
import { useApp } from "@/context/app-context";
import { BubbleField } from "@/components/BubbleField";
import { BubbleShell } from "@/components/BubbleShell";
import { Button } from "@/components/ui/button";

type Props = {
  onStartBubble: () => void;
};

export function DashboardView({ onStartBubble }: Props) {
  const { activeDashboard, mode } = useApp();

  const bubbles = activeDashboard.bubbles;
  const isEmpty = bubbles.length === 0;

  const nextBubble = useMemo(
    () => bubbles.find((b) => b.isNext) ?? bubbles[0],
    [bubbles],
  );

  return (
    <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
      {/* Sky background */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `
            linear-gradient(180deg, rgba(255,240,250,0.3) 0%, rgba(230,220,255,0.15) 40%, rgba(255,255,255,0.1) 100%),
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'%3E%3Cdefs%3E%3ClinearGradient id='sky' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%23f5d0e8'/%3E%3Cstop offset='35%25' stop-color='%23e8d4f8'/%3E%3Cstop offset='70%25' stop-color='%23d4e8f8'/%3E%3Cstop offset='100%25' stop-color='%23f0e8f5'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill='url(%23sky)' width='1200' height='800'/%3E%3Cellipse cx='200' cy='120' rx='180' ry='60' fill='%23fff' opacity='0.5'/%3E%3Cellipse cx='500' cy='90' rx='220' ry='70' fill='%23fff' opacity='0.45'/%3E%3Cellipse cx='900' cy='140' rx='200' ry='55' fill='%23fff' opacity='0.4'/%3E%3C/svg%3E")
          `,
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-violet-50/20 via-transparent to-white/30" />

      {/* Top actions */}
      <header className="relative z-10 flex items-center justify-end gap-2 px-6 py-5">
        {[Search, Bell, User].map((Icon, i) => (
          <button
            key={i}
            type="button"
            className="flex size-10 items-center justify-center rounded-full border border-white/60 bg-white/40 text-foreground/80 shadow-sm backdrop-blur-md transition-colors hover:bg-white/60"
            aria-label={i === 0 ? "Search" : i === 1 ? "Notifications" : "Account"}
          >
            <Icon className="size-4" />
          </button>
        ))}
      </header>

      {/* Focus mode banner */}
      {mode === "focus" && !isEmpty && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 mx-auto max-w-md px-6 text-center"
        >
          <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
            Focus mode
          </p>
          <p className="mt-1 text-lg text-foreground/80">
            One bubble. One thing. You&apos;ve got this.
          </p>
        </motion.div>
      )}

      {/* Bubble field or empty state */}
      <div className="relative z-10 min-h-0 flex-1">
        {isEmpty ? (
          <EmptyDashboard onStartBubble={onStartBubble} />
        ) : (
          <BubbleField
            bubbles={bubbles}
            mode={mode}
            nextBubbleId={nextBubble?.id}
          />
        )}
      </div>
    </div>
  );
}

function EmptyDashboard({ onStartBubble }: { onStartBubble: () => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 pb-16 text-center">
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative mb-8"
      >
        <BubbleShell size="lg" priority>
          <span className="text-5xl">🏠</span>
        </BubbleShell>
        <div className="absolute -left-8 top-4">
          <BubbleShell size="sm" />
        </div>
        <div className="absolute -right-6 bottom-2">
          <BubbleShell size="xs" />
        </div>
        <span className="absolute -top-2 right-0 text-violet-400">✦</span>
        <span className="absolute bottom-4 -left-4 text-violet-300">✦</span>
      </motion.div>

      <h1 className="max-w-lg text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        This dashboard is ready for your bubbles.
      </h1>
      <p className="mt-3 text-base text-muted-foreground">
        Start by adding your first bubble.
      </p>

      <Button
        onClick={onStartBubble}
        size="lg"
        className="mt-8 h-12 gap-2 rounded-full bg-violet-600 px-8 text-base text-white shadow-lg shadow-violet-300/40 hover:bg-violet-700"
      >
        <Plus className="size-5" />
        Start a bubble
      </Button>

      <p className="font-handwritten mt-10 max-w-xs text-lg leading-relaxed text-violet-600">
        Add anything that&apos;s on your mind.
        <br />
        Big or small, it all counts.
      </p>
    </div>
  );
}
