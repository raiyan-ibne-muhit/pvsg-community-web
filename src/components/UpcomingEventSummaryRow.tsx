"use client";

import Link from "next/link";
import type { CommunityEvent } from "@/types/community";
import { community, getGameName } from "@/config/community";
import { formatDateTile } from "@/lib/date";
import { useSyncedRsvp } from "./RsvpControl";

export function UpcomingEventSummaryRow({ event }: { event: CommunityEvent }) {
  const { attendees, isAttending } = useSyncedRsvp(event.id, event.rsvps);
  const tile = formatDateTile(event.startTimeIso);

  return (
    <li className="border-t border-border first:border-t-0">
      <Link
        href={`/games/${event.gameSlug}`}
        className="group flex flex-col gap-3 px-4 py-4 transition-colors hover:bg-surface-hover sm:flex-row sm:items-center sm:justify-between sm:px-5"
      >
        <div className="flex items-center gap-4">
          <div className="flex w-14 shrink-0 flex-col items-center rounded-md border border-border bg-surface-inset px-2 py-1.5 text-center leading-tight">
            <span className="font-mono text-[10px] tracking-wider text-muted">
              {tile.weekday}
            </span>
            <span className="font-mono text-lg font-semibold text-text tabular-nums">
              {tile.day}
            </span>
            <span className="font-mono text-[10px] tracking-wider text-muted">
              {tile.month}
            </span>
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-medium tracking-wider text-teal uppercase">
                {getGameName(event.gameSlug)}
              </span>
              <span className="text-border-strong">·</span>
              <span className="font-mono text-xs text-muted tabular-nums">
                {tile.time} {community.timezoneShort}
              </span>
            </div>
            <p className="mt-0.5 truncate font-display text-base font-semibold text-text transition-colors group-hover:text-teal">
              {event.title}
            </p>
            <p className="text-xs text-muted">{event.format}</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 pl-[72px] sm:justify-end sm:pl-0">
          {isAttending && (
            <span className="rounded border border-teal-border bg-teal-soft px-2 py-0.5 font-mono text-[11px] font-medium text-teal">
              Going
            </span>
          )}
          <span className="font-mono text-xs text-muted tabular-nums">
            <span className="text-text">{attendees.length}</span>/{event.capacity}{" "}
            RSVP
          </span>
          <span
            aria-hidden="true"
            className="text-sm text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-teal"
          >
            →
          </span>
        </div>
      </Link>
    </li>
  );
}
