export type ViewMode = "all" | "focus" | "calm" | "hidden";

export type AppView = "dashboard" | "wins" | "personalise" | "settings" | "account";

export type BubbleColor = "lavender" | "rose" | "sky" | "mint" | "peach" | "lilac";

export type SmallBubble = {
  id: string;
  label: string;
  x: number;
  y: number;
  completed?: boolean;
};

export type MainBubble = {
  id: string;
  name: string;
  icon: string;
  color: BubbleColor;
  x: number;
  y: number;
  smallBubbles: SmallBubble[];
  isNext?: boolean;
};

export type Dashboard = {
  id: string;
  name: string;
  bubbles: MainBubble[];
};

export type WinRecord = {
  id: string;
  bubbleName: string;
  completedAt: string;
};
