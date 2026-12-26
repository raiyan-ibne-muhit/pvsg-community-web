"use client";

import { useMemo, useState } from "react";
import type { CommunityEvent, EventStatus } from "@/types/community";
import { EventCard } from "./EventCard";

interface EventsBrowserProps {
  events: CommunityEvent[];
}

export function EventsBrowser({ events }: EventsBrowserProps) {
  const [status, setStatus] = useState<EventStatus>("upcoming");

  const filteredEvents = useMemo(() => {
    return events
      .filter((event) => event.status === status)
      .sort((a, b) => {
        const diff = new Date(a.startsAtIso).getTime() - new Date(b.startsAtIso).getTime();
        return status === "upcoming" ? diff : -diff;
      });
  }, [events, status]);

  const upcomingCount = useMemo(
    () => events.filter((event) => event.status === "upcoming").length,
    [events]
  );

  const pastCount = useMemo(
    () => events.filter((event) => event.status === "past").length,
    [events]
  );

  return (
    <div className="space-y-6">
      <div className="liquid-surface flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4">
        <div role="tablist" aria-label="Event status" className="flex items-center gap-2">
          <button
            type="button"
            role="tab"
            id="tab-upcoming"
            aria-selected={status === "upcoming"}
            aria-controls="events-tabpanel"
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
            id="tab-past"
            aria-selected={status === "past"}
            aria-controls="events-tabpanel"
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

        <p className="tabular-nums text-xs text-muted">
          Showing <span className="font-medium text-text">{filteredEvents.length}</span> {status}{" "}
          events
        </p>
      </div>

      <div
        id="events-tabpanel"
        role="tabpanel"
        aria-labelledby={status === "upcoming" ? "tab-upcoming" : "tab-past"}
      >
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="liquid-surface rounded-2xl p-10 text-center">
            <p className="font-display text-lg font-medium text-text">
              No {status} events scheduled yet.
            </p>
            <p className="mt-2 text-sm text-muted">
              Toggle between upcoming and past sessions to review the schedule.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
