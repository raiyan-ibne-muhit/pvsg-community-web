"use client";

import { useSyncExternalStore } from "react";
import { readRsvpIds, subscribeRsvpChange, toggleRsvpId } from "@/lib/rsvp-store";
import { CheckIcon } from "./Icons";

interface RsvpControlProps {
  eventId: string;
  eventTitle: string;
  baseCount: number;
  capacity: number;
}

const getServerSnapshot = () => false;

export function RsvpControl({
  eventId,
  eventTitle,
  baseCount,
  capacity,
}: RsvpControlProps) {
  const hasRsvped = useSyncExternalStore(
    subscribeRsvpChange,
    () => readRsvpIds().includes(eventId),
    getServerSnapshot
  );

  const count = baseCount + (hasRsvped ? 1 : 0);
  const fillPercent = Math.min(100, Math.round((count / Math.max(capacity, 1)) * 100));
  const isFull = count >= capacity && !hasRsvped;

  const handleToggle = () => {
    if (isFull) return;
    toggleRsvpId(eventId);
  };

  return (
    <div className="mt-5 flex flex-col gap-3 border-t border-text/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 flex-1 sm:max-w-xs">
        <div className="flex items-center justify-between text-xs text-muted">
          <span aria-live="polite">
            <strong className="tabular-nums font-semibold text-text">{count}</strong> /{" "}
            <span className="tabular-nums">{capacity}</span> players signed up
          </span>
          <span className="tabular-nums">{fillPercent}%</span>
        </div>
        <div
          className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-bg/70"
          role="progressbar"
          aria-valuenow={count}
          aria-valuemin={0}
          aria-valuemax={capacity}
          aria-label={`Spots filled for ${eventTitle}`}
        >
          <div
            className="h-full rounded-full bg-teal transition-all duration-300"
            style={{ width: `${fillPercent}%` }}
          />
        </div>
      </div>

      <button
        type="button"
        id={`rsvp-${eventId}`}
        onClick={handleToggle}
        disabled={isFull}
        aria-pressed={hasRsvped}
        aria-label={
          hasRsvped
            ? `Cancel RSVP for ${eventTitle}`
            : isFull
              ? `${eventTitle} lobby is full`
              : `RSVP for ${eventTitle}`
        }
        className={`liquid-btn rounded-full px-4 py-2 text-sm whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-60 ${
          hasRsvped ? "liquid-btn-primary" : "liquid-btn-secondary"
        }`}
      >
        {hasRsvped ? (
          <>
            <CheckIcon className="h-4 w-4" />
            Going (Undo)
          </>
        ) : isFull ? (
          "Lobby Full"
        ) : (
          "RSVP Spot"
        )}
      </button>
    </div>
  );
}
