"use client";

import { useMemo, useState } from "react";
import type { CommunityEvent, EventStatus } from "@/types/community";
import { EventCard } from "./EventCard";

interface GameHubEventsProps {
  gameName: string;
  events: CommunityEvent[];
}

export function GameHubEvents({ gameName, events }: GameHubEventsProps) {
  const [status, setStatus] = useState<EventStatus>("upcoming");

  const filteredEvents = useMemo(() => {
    return events
      .filter((event) => event.status === status)
      .sort((a, b) => {
        const diff = new Date(a.startsAtIso).getTime() - new Date(b.startsAtIso).getTime();
        return status === "upcoming" ? diff : -diff;
      });
  }, [events, status]);

  const upcomingCount = events.filter((event) => event.status === "upcoming").length;
  const pastCount = events.filter((event) => event.status === "past").length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-text">
          {gameName} Events
        </h2>
        <div role="tablist" aria-label={`${gameName} event status`} className="flex items-center gap-2">
          <button
            type="button"
            role="tab"
            id="hub-tab-upcoming"
            aria-selected={status === "upcoming"}
            aria-controls="hub-events-panel"
            onClick={() => setStatus("upcoming")}
            className={`liquid-btn rounded-full px-4 py-2 text-sm ${
              status === "upcoming" ? "liquid-btn-active" : "liquid-btn-ghost"
            }`}
          >
            Upcoming
            <span className="tabular-nums rounded-full bg-bg/50 px-2 py-0.5 text-xs">
              {upcomingCount}
            </span>
          </button>
          <button
            type="button"
            role="tab"
            id="hub-tab-past"
            aria-selected={status === "past"}
            aria-controls="hub-events-panel"
            onClick={() => setStatus("past")}
            className={`liquid-btn rounded-full px-4 py-2 text-sm ${
              status === "past" ? "liquid-btn-active" : "liquid-btn-ghost"
            }`}
          >
            Past
            <span className="tabular-nums rounded-full bg-bg/50 px-2 py-0.5 text-xs">
              {pastCount}
            </span>
          </button>
        </div>
      </div>

      <div
        id="hub-events-panel"
        role="tabpanel"
        aria-labelledby={status === "upcoming" ? "hub-tab-upcoming" : "hub-tab-past"}
      >
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} showGameLink={false} />
            ))}
          </div>
        ) : (
          <div className="liquid-surface rounded-2xl p-8 text-center text-sm text-muted">
            No {status} {gameName} events are scheduled right now.
          </div>
        )}
      </div>
    </div>
  );
}
