"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const SUGGESTED_ICONS = ["✨", "🏠", "📋", "💜", "🌿", "☕", "📝", "🎯"];

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (name: string, icon: string) => void;
};

export function StartBubbleModal({ open, onOpenChange, onSave }: Props) {
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("✨");

  const handleSave = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    onSave(trimmed, icon);
    setName("");
    setIcon("✨");
    onOpenChange(false);
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      setName("");
      setIcon("✨");
    }
    onOpenChange(next);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="border-violet-100/80 bg-white/95 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground">Start a bubble</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">
          What would you like to make lighter?
        </p>
        <div className="space-y-3">
          <div className="space-y-2">
            <Label htmlFor="bubble-name" className="sr-only">
              Bubble name
            </Label>
            <Input
              id="bubble-name"
              placeholder="e.g. Clean kitchen"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSave()}
              className="border-violet-200/80 focus-visible:ring-violet-300"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_ICONS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => setIcon(emoji)}
                className={`flex size-10 items-center justify-center rounded-full border text-lg transition-colors ${
                  icon === emoji
                    ? "border-violet-400 bg-violet-50"
                    : "border-violet-100 hover:bg-violet-50/50"
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
        <DialogFooter className="gap-2 sm:gap-2">
          <Button
            variant="outline"
            onClick={() => handleOpenChange(false)}
            className="border-violet-200 text-foreground"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={!name.trim()}
            className="bg-violet-600 text-white hover:bg-violet-700"
          >
            Save bubble
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
