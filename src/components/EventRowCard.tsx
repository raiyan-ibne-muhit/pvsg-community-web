"use client";

import { useState } from "react";
import Link from "next/link";
import type { CommunityEvent } from "@/types/community";
import { getGameName } from "@/config/community";
import { formatDateTile, formatEventDateTime } from "@/lib/date";
import { CountdownTimer } from "./CountdownTimer";
import { RsvpControl, useSyncedRsvp } from "./RsvpControl";

interface EventRowCardProps {
  event: CommunityEvent;
  showCountdown?: boolean;
  hideGameLink?: boolean;
}

export function EventRowCard({
  event,
  showCountdown = false,
  hideGameLink = false,
}: EventRowCardProps) {
  const { attendees, isAttending, activeHandle } = useSyncedRsvp(
    event.id,
    event.rsvps,
  );
  const [rosterOpen, setRosterOpen] = useState(false);
  const tile = formatDateTile(event.startTimeIso);
  const isPast = event.status === "past";

  return (
    <article className="rounded-xl border border-border bg-surface p-5 transition-colors hover:border-border-strong sm:p-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex w-16 shrink-0 flex-col items-center rounded-lg border border-border bg-surface-inset px-2 py-2.5 text-center leading-tight">
            <span className="font-mono text-[10px] tracking-wider text-muted">
              {tile.month}
            </span>
            <span className="font-mono text-2xl font-semibold text-text tabular-nums">
              {tile.day}
            </span>
            <span className="font-mono text-[10px] tracking-wider text-muted tabular-nums">
              {tile.time}
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              {hideGameLink ? (
                <span className="font-mono text-xs font-medium tracking-wider text-teal uppercase">
                  {getGameName(event.gameSlug)}
                </span>
              ) : (
                <Link
                  href={`/games/${event.gameSlug}`}
                  className="font-mono text-xs font-medium tracking-wider text-teal uppercase transition-opacity hover:opacity-80"
                >
                  {getGameName(event.gameSlug)}
                </Link>
              )}
              <span className="text-border-strong">·</span>
              <span className="text-xs text-muted">{event.format}</span>
              <span className="text-border-strong">·</span>
              <span className="text-xs text-muted">Host: {event.host}</span>
              {showCountdown && !isPast && (
                <>
                  <span className="text-border-strong">·</span>
                  <CountdownTimer
                    startTimeIso={event.startTimeIso}
                    durationMinutes={event.durationMinutes}
                    variant="compact"
                  />
                </>
              )}
            </div>

            <h3 className="mt-1.5 font-display text-xl font-semibold text-text">
              {event.title}
            </h3>

            <p className="mt-1 text-sm leading-relaxed text-muted">
              {event.description}
            </p>

            <p className="mt-2 font-mono text-xs text-muted tabular-nums">
              <time dateTime={event.startTimeIso}>
                {formatEventDateTime(event.startTimeIso)}
              </time>
              {event.lobbyNote && !isPast ? ` · ${event.lobbyNote}` : ""}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-3 border-t border-border pt-4 lg:w-[270px] lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          {isPast && event.result ? (
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] tracking-wider text-muted uppercase">
                Final Result
              </span>
              <p className="font-display text-base font-semibold text-text">
                {event.result.winner}
              </p>
              <p className="font-mono text-sm font-semibold text-teal tabular-nums">
                {event.result.score}
              </p>
              <p className="text-xs leading-relaxed text-muted">
                {event.result.summary}
              </p>
              <p className="mt-1 font-mono text-xs text-muted tabular-nums">
                {attendees.length} played
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-text tabular-nums">
                  <span className="font-mono font-semibold text-teal">
                    {attendees.length}
                  </span>{" "}
                  / {event.capacity} signed up
                </span>
                <button
                  type="button"
                  aria-expanded={rosterOpen}
                  onClick={() => setRosterOpen((open) => !open)}
                  className="text-xs font-medium text-muted underline decoration-border-strong underline-offset-4 transition-colors hover:text-text"
                >
                  {rosterOpen ? "Hide list" : "View list"}
                </button>
              </div>

              <div
                aria-hidden="true"
                className="h-1.5 w-full overflow-hidden rounded-full bg-surface-inset"
              >
                <div
                  className="h-full rounded-full bg-teal transition-all duration-300"
                  style={{
                    width: `${Math.min(100, Math.round((attendees.length / Math.max(1, event.capacity)) * 100))}%`,
                  }}
                />
              </div>

              <RsvpControl
                eventId={event.id}
                eventTitle={event.title}
                seededAttendees={event.rsvps}
                capacity={event.capacity}
                compact
              />
            </>
          )}
        </div>
      </div>

      {!isPast && rosterOpen && (
        <div className="mt-4 border-t border-border pt-4">
          <p className="mb-2 font-mono text-[11px] tracking-wider text-muted uppercase">
            Signed-up players ({attendees.length})
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {attendees.map((player) => {
              const isYou =
                isAttending &&
                activeHandle &&
                player.toLowerCase() === activeHandle.toLowerCase();
              return (
                <li
                  key={player}
                  className={`rounded px-2 py-0.5 font-mono text-xs ${
                    isYou
                      ? "border border-teal-border bg-teal-soft text-teal"
                      : "border border-border bg-surface-inset text-muted"
                  }`}
                >
                  {player}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </article>
  );
}
