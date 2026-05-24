"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_DASHBOARDS } from "@/lib/mock-data";
import type { BubblePosition } from "@/lib/bubble-layout";
import type {
  AppView,
  Dashboard,
  MainBubble,
  ViewMode,
  WinRecord,
} from "@/lib/types";

type AppContextValue = {
  dashboards: Dashboard[];
  activeDashboardId: string;
  activeDashboard: Dashboard;
  mode: ViewMode;
  currentView: AppView;
  wins: WinRecord[];
  setMode: (mode: ViewMode) => void;
  setCurrentView: (view: AppView) => void;
  selectDashboard: (id: string) => void;
  createDashboard: (name: string) => void;
  addBubble: (name: string, icon: string) => MainBubble;
  updateBubblePositions: (positions: BubblePosition[]) => void;
  setDashboards: React.Dispatch<React.SetStateAction<Dashboard[]>>;
};

const AppContext = createContext<AppContextValue | null>(null);

function randomPosition() {
  return {
    x: 12 + Math.random() * 65,
    y: 15 + Math.random() * 55,
  };
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [dashboards, setDashboards] = useState<Dashboard[]>(DEFAULT_DASHBOARDS);
  const [activeDashboardId, setActiveDashboardId] = useState("home");
  const [mode, setMode] = useState<ViewMode>("all");
  const [currentView, setCurrentView] = useState<AppView>("dashboard");
  const [wins, setWins] = useState<WinRecord[]>([]);

  const activeDashboard = useMemo(
    () =>
      dashboards.find((d) => d.id === activeDashboardId) ?? dashboards[0],
    [dashboards, activeDashboardId],
  );

  const selectDashboard = useCallback((id: string) => {
    setActiveDashboardId(id);
    setCurrentView("dashboard");
  }, []);

  const createDashboard = useCallback((name: string) => {
    const id = `dash-${Date.now()}`;
    const newDashboard: Dashboard = { id, name, bubbles: [] };
    setDashboards((prev) => [...prev, newDashboard]);
    setActiveDashboardId(id);
    setCurrentView("dashboard");
  }, []);

  const addBubble = useCallback(
    (name: string, icon: string) => {
      const pos = randomPosition();
      const bubble: MainBubble = {
        id: `bubble-${Date.now()}`,
        name,
        icon,
        color: "lavender",
        x: pos.x,
        y: pos.y,
        smallBubbles: [],
        isNext: activeDashboard.bubbles.length === 0,
      };

      setDashboards((prev) =>
        prev.map((d) =>
          d.id === activeDashboardId
            ? { ...d, bubbles: [...d.bubbles, bubble] }
            : d,
        ),
      );

      return bubble;
    },
    [activeDashboard.bubbles.length, activeDashboardId],
  );

  const updateBubblePositions = useCallback(
    (positions: BubblePosition[]) => {
      setDashboards((prev) =>
        prev.map((d) => {
          if (d.id !== activeDashboardId) return d;
          return {
            ...d,
            bubbles: d.bubbles.map((b) => {
              const pos = positions.find((p) => p.id === b.id);
              return pos ? { ...b, x: pos.x, y: pos.y } : b;
            }),
          };
        }),
      );
    },
    [activeDashboardId],
  );

  const value = useMemo(
    () => ({
      dashboards,
      activeDashboardId,
      activeDashboard,
      mode,
      currentView,
      wins,
      setMode,
      setCurrentView,
      selectDashboard,
      createDashboard,
      addBubble,
      updateBubblePositions,
      setDashboards,
    }),
    [
      dashboards,
      activeDashboardId,
      activeDashboard,
      mode,
      currentView,
      wins,
      selectDashboard,
      createDashboard,
      addBubble,
      updateBubblePositions,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
