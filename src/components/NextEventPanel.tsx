"use client";

import Image from "next/image";
import Link from "next/link";
import type { CommunityEvent, GameConfig } from "@/types/community";
import { formatEventDateTime } from "@/lib/date";
import { CountdownTimer } from "./CountdownTimer";
import { RsvpControl, useSyncedRsvp } from "./RsvpControl";

interface NextEventPanelProps {
  event: CommunityEvent;
  game: GameConfig;
}

export function NextEventPanel({ event, game }: NextEventPanelProps) {
  const { attendees, activeHandle, isAttending } = useSyncedRsvp(
    event.id,
    event.rsvps,
  );
  const fillPercent = Math.min(
    100,
    Math.round((attendees.length / Math.max(1, event.capacity)) * 100),
  );
  const spotsLeft = Math.max(0, event.capacity - attendees.length);

  return (
    <section
      aria-labelledby="next-event-heading"
      className="overflow-hidden rounded-xl border border-border-strong bg-surface"
    >
      <div className="relative h-36 w-full overflow-hidden border-b border-border sm:h-40">
        <Image
          src={game.coverImage}
          alt={game.coverAlt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 660px"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-surface via-surface/70 to-bg/35"
        />
        <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 p-5">
          <div className="flex items-center gap-2">
            <span className="rounded bg-teal px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-bg uppercase">
              Next Event
            </span>
            <Link
              href={`/games/${game.slug}`}
              className="rounded border border-border-strong bg-bg/85 px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wider text-text uppercase transition-colors hover:border-teal-border hover:text-teal"
            >
              {game.name}
            </Link>
          </div>
          <span className="font-mono text-xs text-text/90 tabular-nums">
            {event.format}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-5 p-5 sm:p-6">
        <div className="flex flex-col gap-1.5">
          <h2
            id="next-event-heading"
            className="font-display text-2xl font-semibold tracking-tight text-text sm:text-[26px]"
          >
            {event.title}
          </h2>
          <p className="text-sm text-muted">
            <time dateTime={event.startTimeIso}>
              {formatEventDateTime(event.startTimeIso)}
            </time>
            <span className="mx-2 text-border-strong">·</span>
            Host: <span className="text-text">{event.host}</span>
          </p>
        </div>

        <CountdownTimer
          startTimeIso={event.startTimeIso}
          durationMinutes={event.durationMinutes}
          variant="panel"
        />

        <div className="rounded-lg border border-border bg-surface-inset p-4">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-sm font-medium text-text">
              <span className="font-mono font-semibold text-teal tabular-nums">
                {attendees.length}
              </span>{" "}
              <span className="text-muted tabular-nums">
                / {event.capacity} signed up
              </span>
            </p>
            <span className="font-mono text-xs text-muted tabular-nums">
              {spotsLeft === 0
                ? "Lobby full · waitlist open"
                : `${spotsLeft} spot${spotsLeft === 1 ? "" : "s"} left`}
            </span>
          </div>

          <div
            aria-hidden="true"
            className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-surface"
          >
            <div
              className="h-full rounded-full bg-teal transition-all duration-300"
              style={{ width: `${fillPercent}%` }}
            />
          </div>

          <ul
            aria-label="Current RSVP list"
            className="mt-3.5 flex flex-wrap gap-1.5"
          >
            {attendees.slice(0, 10).map((player) => {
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
                      : "border border-border bg-surface text-muted"
                  }`}
                >
                  {player}
                </li>
              );
            })}
            {attendees.length > 10 && (
              <li className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-xs text-muted tabular-nums">
                +{attendees.length - 10} more
              </li>
            )}
          </ul>
        </div>

        <RsvpControl
          eventId={event.id}
          eventTitle={event.title}
          seededAttendees={event.rsvps}
          capacity={event.capacity}
        />
      </div>
    </section>
  );
}
