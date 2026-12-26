import { formatEventDate, formatEventTime } from "@/lib/date";
import type { CommunityEvent } from "@/types/community";
import { RsvpControl } from "./RsvpControl";

interface EventCardProps {
  event: CommunityEvent;
}

export function EventCard({ event }: EventCardProps) {
  const isUpcoming = event.status === "upcoming";

  return (
    <article className="liquid-surface flex flex-col justify-between rounded-2xl p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`liquid-chip px-3 py-1 text-xs font-medium ${
              isUpcoming ? "liquid-chip-teal" : ""
            }`}
          >
            {isUpcoming ? "Upcoming" : "Completed"}
          </span>
          <span className="tabular-nums text-xs font-medium text-muted">
            Host: <span className="text-text">{event.host}</span>
          </span>
        </div>

        <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-text">
          {event.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-muted">{event.summary}</p>

        <dl className="mt-4 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2">
          <div className="liquid-footer-panel rounded-xl px-3.5 py-2.5">
            <dt className="text-xs text-muted">Date &amp; Time</dt>
            <dd className="tabular-nums mt-0.5 font-medium text-text">
              {formatEventDate(event.startsAtIso)} · {formatEventTime(event.startsAtIso)}
            </dd>
          </div>
          <div className="liquid-footer-panel rounded-xl px-3.5 py-2.5">
            <dt className="text-xs text-muted">Format</dt>
            <dd className="mt-0.5 font-medium text-text">{event.format}</dd>
          </div>
        </dl>

        <p className="mt-3 text-xs text-muted">
          Channel: <span className="text-text">{event.sessionChannel}</span>
        </p>
      </div>

      {isUpcoming ? (
        <RsvpControl
          eventId={event.id}
          eventTitle={event.title}
          baseCount={event.baseRsvpCount}
          capacity={event.capacity}
        />
      ) : (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-text/10 pt-4 text-sm">
          <span className="text-muted">
            Outcome: <span className="text-text">{event.resultSummary ?? "Completed"}</span>
          </span>
          <span className="tabular-nums liquid-chip px-3 py-1 text-xs text-muted">
            {event.baseRsvpCount} attended
          </span>
        </div>
      )}
    </article>
  );
}
