"use client";

import { useApp } from "@/context/app-context";

const STATS = [
  { label: "Today", value: 0 },
  { label: "This week", value: 0 },
  { label: "This month", value: 0 },
  { label: "All time", value: 0 },
];

export function WinsPage() {
  const { wins } = useApp();

  return (
    <div className="flex-1 overflow-y-auto bg-gradient-to-b from-violet-50/50 to-white px-8 py-10">
      <h1 className="text-3xl font-semibold text-foreground">Wins 🎉</h1>
      <p className="mt-2 text-muted-foreground">
        Every bubble you pop is progress.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {STATS.map(({ label, value }) => (
          <div
            key={label}
            className="rounded-2xl border border-violet-100 bg-white px-4 py-5 shadow-sm"
          >
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {label}
            </p>
            <p className="mt-2 text-3xl font-semibold text-foreground">
              {wins.length > 0 && label === "All time" ? wins.length : value}
            </p>
          </div>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="text-lg font-medium text-foreground">Recent wins</h2>
        {wins.length === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">
            Popped bubbles will appear here.
          </p>
        ) : (
          <ul className="mt-4 space-y-2">
            {wins.map((w) => (
              <li
                key={w.id}
                className="rounded-xl border border-violet-100 bg-white px-4 py-3 text-sm text-foreground"
              >
                {w.bubbleName}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
