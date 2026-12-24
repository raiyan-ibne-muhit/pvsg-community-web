"use client";

import { useState } from "react";
import type { CommunityEvent, EventStatus } from "@/types/community";
import { EventRowCard } from "./EventRowCard";

interface GameEventsSectionProps {
  gameName: string;
  upcomingEvents: CommunityEvent[];
  pastEvents: CommunityEvent[];
}

export function GameEventsSection({
  gameName,
  upcomingEvents,
  pastEvents,
}: GameEventsSectionProps) {
  const [tab, setTab] = useState<EventStatus>("upcoming");
  const activeList = tab === "upcoming" ? upcomingEvents : pastEvents;

  return (
    <section aria-labelledby="game-events-heading" className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2
          id="game-events-heading"
          className="font-display text-2xl font-semibold text-text"
        >
          {gameName} Schedule
        </h2>

        <div
          role="tablist"
          aria-label={`${gameName} events timeframe`}
          className="inline-flex rounded-lg border border-border bg-surface p-1"
        >
          {(
            [
              { id: "upcoming", label: "Upcoming", count: upcomingEvents.length },
              { id: "past", label: "Past", count: pastEvents.length },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-teal font-semibold text-bg"
                    : "text-muted hover:text-text"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    active ? "text-bg/80" : "text-muted"
                  }`}
                >
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {activeList.length === 0 ? (
        <div className="rounded-xl border border-border bg-surface p-8 text-center text-sm text-muted">
          No {tab} {gameName} events scheduled right now.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {activeList.map((event, idx) => (
            <EventRowCard
              key={event.id}
              event={event}
              hideGameLink
              showCountdown={tab === "upcoming" && idx === 0}
            />
          ))}
        </div>
      )}
    </section>
  );
}
