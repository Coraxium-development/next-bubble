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

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (name: string) => void;
};

export function NewDashboardModal({ open, onOpenChange, onCreate }: Props) {
  const [name, setName] = useState("");

  const handleCreate = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    onCreate(trimmed);
    setName("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-violet-100/80 bg-white/95 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground">New dashboard</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">
          What would you like to call it?
        </p>
        <div className="space-y-2">
          <Label htmlFor="dashboard-name" className="sr-only">
            Dashboard name
          </Label>
          <Input
            id="dashboard-name"
            placeholder="Dashboard name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleCreate()}
            className="border-violet-200/80 focus-visible:ring-violet-300"
          />
        </div>
        <DialogFooter className="gap-2 sm:gap-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="border-violet-200 text-foreground"
          >
            Cancel
          </Button>
          <Button
            onClick={handleCreate}
            disabled={!name.trim()}
            className="bg-violet-600 text-white hover:bg-violet-700"
          >
            Create dashboard
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
