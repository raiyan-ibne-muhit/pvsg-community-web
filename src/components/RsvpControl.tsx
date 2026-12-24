"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  mergeAttendees,
  readRsvpMap,
  readSavedHandle,
  sanitizeHandle,
  setEventRsvp,
  subscribeRsvpUpdates,
  type RsvpMap,
} from "@/lib/rsvp-store";

export function useSyncedRsvp(eventId: string, seededAttendees: string[]) {
  const [rsvpMap, setRsvpMap] = useState<RsvpMap>({});
  const [savedHandle, setSavedHandle] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const sync = () => {
      setRsvpMap(readRsvpMap());
      setSavedHandle(readSavedHandle());
    };
    sync();
    setHydrated(true);
    return subscribeRsvpUpdates(sync);
  }, []);

  const override = hydrated ? rsvpMap[eventId] : undefined;
  const { attendees, isAttending } = mergeAttendees(seededAttendees, override);

  return {
    attendees,
    isAttending,
    savedHandle: hydrated ? savedHandle : "",
    activeHandle: override?.handle || (hydrated ? savedHandle : ""),
    setAttendance: (handle: string, attending: boolean) => {
      const next = setEventRsvp(eventId, handle, attending);
      setRsvpMap(next);
      setSavedHandle(sanitizeHandle(handle));
    },
  };
}

interface RsvpControlProps {
  eventId: string;
  eventTitle: string;
  seededAttendees: string[];
  capacity: number;
  compact?: boolean;
}

export function RsvpControl({
  eventId,
  eventTitle,
  seededAttendees,
  capacity,
  compact = false,
}: RsvpControlProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const { attendees, isAttending, savedHandle, activeHandle, setAttendance } =
    useSyncedRsvp(eventId, seededAttendees);
  const [draftHandle, setDraftHandle] = useState("");
  const [showInput, setShowInput] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (savedHandle && !draftHandle) {
      setDraftHandle(savedHandle);
    }
  }, [savedHandle, draftHandle]);

  useEffect(() => {
    if (showInput) {
      inputRef.current?.focus();
    }
  }, [showInput]);

  const isFull = attendees.length >= capacity && !isAttending;

  function handlePrimaryClick() {
    setError("");
    if (isAttending) {
      setAttendance(activeHandle || savedHandle, false);
      return;
    }
    if (savedHandle) {
      setAttendance(savedHandle, true);
      return;
    }
    setShowInput(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleaned = sanitizeHandle(draftHandle);
    if (cleaned.length < 2) {
      setError("Enter at least 2 characters for your handle.");
      return;
    }
    setError("");
    setAttendance(cleaned, true);
    setShowInput(false);
  }

  if (showInput && !isAttending) {
    return (
      <form
        onSubmit={handleSubmit}
        className={`flex flex-col gap-2 ${compact ? "w-full sm:w-auto" : "w-full"}`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor={inputId} className="sr-only">
            In-game handle for {eventTitle}
          </label>
          <input
            ref={inputRef}
            id={inputId}
            type="text"
            value={draftHandle}
            onChange={(e) => {
              setDraftHandle(e.target.value);
              if (error) setError("");
            }}
            placeholder="Your in-game handle"
            maxLength={24}
            className="h-10 min-w-[180px] flex-1 rounded-md border border-border-strong bg-surface-inset px-3 text-sm text-text placeholder:text-muted focus:border-teal focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center rounded-md bg-teal px-4 text-sm font-semibold text-bg transition-colors hover:bg-teal-hover"
          >
            {isFull ? "Join waitlist" : "Confirm RSVP"}
          </button>
          <button
            type="button"
            onClick={() => {
              setShowInput(false);
              setError("");
            }}
            className="inline-flex h-10 items-center justify-center rounded-md border border-border-strong px-3 text-sm font-medium text-muted transition-colors hover:text-text"
          >
            Cancel
          </button>
        </div>
        {error && (
          <p role="alert" className="text-xs text-teal">
            {error}
          </p>
        )}
      </form>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-3 ${compact ? "" : "justify-between"}`}>
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handlePrimaryClick}
          aria-pressed={isAttending}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition-colors ${
            isAttending
              ? "border border-teal-border bg-teal-soft text-teal hover:bg-surface-hover"
              : "bg-teal text-bg hover:bg-teal-hover"
          }`}
        >
          {isAttending ? (
            <>
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
                className="h-3.5 w-3.5"
              >
                <path d="M3 8.5l3 3 7-7" strokeLinecap="square" />
              </svg>
              <span>RSVP confirmed</span>
            </>
          ) : isFull ? (
            <span>Join waitlist</span>
          ) : (
            <span>RSVP now</span>
          )}
        </button>

        {isAttending && (
          <button
            type="button"
            onClick={() => setAttendance(activeHandle || savedHandle, false)}
            className="text-xs font-medium text-muted underline decoration-border-strong underline-offset-4 transition-colors hover:text-text"
          >
            Cancel
          </button>
        )}
      </div>

      {!compact && (
        <p className="text-xs text-muted">
          {isAttending ? (
            <>
              Saved on this device as{" "}
              <span className="font-mono text-text">{activeHandle}</span>
            </>
          ) : (
            "Saved locally · backend sync added in Phase 3"
          )}
        </p>
      )}
    </div>
  );
}
