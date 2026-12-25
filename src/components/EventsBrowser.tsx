"use client";

import { useMemo, useState } from "react";
import { communityConfig } from "@/config/community";
import type { CommunityEvent, EventStatus, GameSlug } from "@/types/community";
import { EventCard } from "./EventCard";

interface EventsBrowserProps {
  events: CommunityEvent[];
}

export function EventsBrowser({ events }: EventsBrowserProps) {
  const [status, setStatus] = useState<EventStatus>("upcoming");
  const [selectedGame, setSelectedGame] = useState<GameSlug | "all">("all");

  const filteredEvents = useMemo(() => {
    return events
      .filter((event) => event.status === status)
      .filter((event) => selectedGame === "all" || event.game === selectedGame)
      .sort((a, b) => {
        const diff = new Date(a.startsAtIso).getTime() - new Date(b.startsAtIso).getTime();
        return status === "upcoming" ? diff : -diff;
      });
  }, [events, status, selectedGame]);

  const upcomingCount = useMemo(
    () =>
      events.filter(
        (event) =>
          event.status === "upcoming" &&
          (selectedGame === "all" || event.game === selectedGame)
      ).length,
    [events, selectedGame]
  );

  const pastCount = useMemo(
    () =>
      events.filter(
        (event) =>
          event.status === "past" &&
          (selectedGame === "all" || event.game === selectedGame)
      ).length,
    [events, selectedGame]
  );

  return (
    <div className="space-y-6">
      <div className="liquid-surface flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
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

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter events by game">
          <button
            type="button"
            onClick={() => setSelectedGame("all")}
            aria-pressed={selectedGame === "all"}
            className={`liquid-btn rounded-full px-3.5 py-1.5 text-xs ${
              selectedGame === "all" ? "liquid-btn-active" : "liquid-btn-ghost"
            }`}
          >
            All Games
          </button>
          {communityConfig.games.map((game) => (
            <button
              key={game.slug}
              type="button"
              onClick={() => setSelectedGame(game.slug)}
              aria-pressed={selectedGame === game.slug}
              className={`liquid-btn rounded-full px-3.5 py-1.5 text-xs ${
                selectedGame === game.slug ? "liquid-btn-active" : "liquid-btn-ghost"
              }`}
            >
              {game.name}
            </button>
          ))}
        </div>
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
              No {status} events match this filter.
            </p>
            <p className="mt-2 text-sm text-muted">
              Switch back to all games or toggle between upcoming and past sessions.
            </p>
            <button
              type="button"
              onClick={() => setSelectedGame("all")}
              className="liquid-btn liquid-btn-secondary mt-5 rounded-full px-4 py-2 text-sm"
            >
              Show All Games
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
