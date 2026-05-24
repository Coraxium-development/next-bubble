"use client";

import { useState } from "react";
import { AppProvider, useApp } from "@/context/app-context";
import { Sidebar } from "@/components/Sidebar";
import { DashboardView } from "@/components/DashboardView";
import { StartBubbleModal } from "@/components/StartBubbleModal";
import { WinsPage } from "@/components/WinsPage";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

function AppContent() {
  const { currentView, addBubble } = useApp();
  const [startOpen, setStartOpen] = useState(false);
  const [smallPromptOpen, setSmallPromptOpen] = useState(false);
  const openStart = () => setStartOpen(true);

  const handleSaveBubble = (name: string, icon: string) => {
    addBubble(name, icon);
    setSmallPromptOpen(true);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-white">
      <Sidebar onStartBubble={openStart} />

      <main className="flex min-w-0 flex-1 flex-col">
        {currentView === "dashboard" && (
          <DashboardView onStartBubble={openStart} />
        )}
        {currentView === "wins" && <WinsPage />}
        {currentView !== "dashboard" && currentView !== "wins" && (
          <PlaceholderView title={currentView} />
        )}
      </main>

      <StartBubbleModal
        open={startOpen}
        onOpenChange={setStartOpen}
        onSave={handleSaveBubble}
      />

      <Dialog open={smallPromptOpen} onOpenChange={setSmallPromptOpen}>
        <DialogContent className="border-violet-100/80 bg-white/95 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-foreground">
              Would you like to add small bubbles?
            </DialogTitle>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-2">
            <Button
              variant="outline"
              onClick={() => setSmallPromptOpen(false)}
              className="border-violet-200 text-foreground"
            >
              Not now
            </Button>
            <Button
              onClick={() => setSmallPromptOpen(false)}
              className="bg-violet-600 text-white hover:bg-violet-700"
            >
              Add small bubbles
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function PlaceholderView({ title }: { title: string }) {
  return (
    <div className="flex flex-1 items-center justify-center bg-violet-50/30">
      <p className="text-muted-foreground capitalize">{title} — coming soon</p>
    </div>
  );
}

export function AppShell() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
