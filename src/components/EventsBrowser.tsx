"use client";

import { useState } from "react";
import type { CommunityEvent, EventStatus, GameSlug } from "@/types/community";
import { community } from "@/config/community";
import { EventRowCard } from "./EventRowCard";

interface EventsBrowserProps {
  upcomingEvents: CommunityEvent[];
  pastEvents: CommunityEvent[];
}

export function EventsBrowser({ upcomingEvents, pastEvents }: EventsBrowserProps) {
  const [tab, setTab] = useState<EventStatus>("upcoming");
  const [selectedGame, setSelectedGame] = useState<GameSlug | "all">("all");

  const activeList = tab === "upcoming" ? upcomingEvents : pastEvents;
  const filtered =
    selectedGame === "all"
      ? activeList
      : activeList.filter((event) => event.gameSlug === selectedGame);

  const nextUpcomingId = upcomingEvents[0]?.id;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 border-b border-border pb-5 md:flex-row md:items-center md:justify-between">
        <div
          role="tablist"
          aria-label="Event timeframe"
          className="inline-flex w-fit rounded-lg border border-border bg-surface p-1"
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
                id={`tab-${item.id}`}
                aria-selected={active}
                aria-controls="events-panel"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-teal text-bg font-semibold"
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

        <div
          role="group"
          aria-label="Filter events by game"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedGame === "all"}
            onClick={() => setSelectedGame("all")}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedGame === "all"
                ? "border-teal-border bg-teal-soft text-teal"
                : "border-border bg-surface text-muted hover:border-border-strong hover:text-text"
            }`}
          >
            All Games
          </button>
          {community.games.map((game) => {
            const active = selectedGame === game.slug;
            return (
              <button
                key={game.slug}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedGame(game.slug)}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-teal-border bg-teal-soft text-teal"
                    : "border-border bg-surface text-muted hover:border-border-strong hover:text-text"
                }`}
              >
                {game.name}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="events-panel"
        role="tabpanel"
        aria-labelledby={`tab-${tab}`}
        className="flex flex-col gap-4"
      >
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-border bg-surface p-8 text-center">
            <p className="text-sm text-muted">
              No {tab} events found for this filter.
            </p>
            <button
              type="button"
              onClick={() => setSelectedGame("all")}
              className="mt-3 text-sm font-medium text-teal underline underline-offset-4"
            >
              Show all games
            </button>
          </div>
        ) : (
          filtered.map((event) => (
            <EventRowCard
              key={event.id}
              event={event}
              showCountdown={tab === "upcoming" && event.id === nextUpcomingId}
            />
          ))
        )}
      </div>
    </div>
  );
}
